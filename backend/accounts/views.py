import logging

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.models import update_last_login
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import OperationalError, connections
from django.middleware.csrf import get_token
from django.utils.decorators import method_decorator
from django.utils.encoding import force_bytes, force_str
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from django.views.decorators.csrf import ensure_csrf_cookie
from store.emails import send_password_reset_email
from rest_framework import status
from rest_framework.authentication import CSRFCheck
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework_simplejwt.tokens import RefreshToken, UntypedToken

from .authentication import (
    GoogleAuthError,
    get_or_create_google_user,
    is_google_configured,
    verify_google_id_token,
)
from .serializers import (
    EmailLoginSerializer,
    EmailRegisterSerializer,
    GoogleLoginSerializer,
    LogoutSerializer,
    TokenVerifySerializer,
    UserProfileSerializer,
    UserProfileUpdateSerializer,
)

logger = logging.getLogger("accounts")
User = get_user_model()


def _enforce_csrf(request) -> None:
    """Enforce Django CSRF validation when refresh/logout uses an HttpOnly cookie."""
    check = CSRFCheck(lambda req: None)
    check.process_request(request)
    reason = check.process_view(request, None, (), {})
    if reason:
        raise PermissionDenied(f"CSRF Failed: {reason}")


def _set_refresh_cookie(response: Response, refresh_token: str) -> None:
    max_age = int(settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds())
    response.set_cookie(
        key=settings.JWT_REFRESH_COOKIE_NAME,
        value=refresh_token,
        max_age=max_age,
        httponly=True,
        secure=settings.JWT_REFRESH_COOKIE_SECURE,
        samesite=settings.JWT_REFRESH_COOKIE_SAMESITE,
        path=settings.JWT_REFRESH_COOKIE_PATH,
    )


def _clear_refresh_cookie(response: Response) -> None:
    response.delete_cookie(
        key=settings.JWT_REFRESH_COOKIE_NAME,
        path=settings.JWT_REFRESH_COOKIE_PATH,
        samesite=settings.JWT_REFRESH_COOKIE_SAMESITE,
    )


def _access_ttl_seconds() -> int:
    return int(settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"].total_seconds())


class AuthConfigView(APIView):
    """Public endpoint returning non-sensitive Google Sign-In client configuration."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        configured = is_google_configured()
        return Response(
            {
                "google_configured": configured,
                "google_client_id": settings.GOOGLE_CLIENT_ID if configured else "",
            },
            status=status.HTTP_200_OK,
        )


class CsrfTokenView(APIView):
    """Issues a CSRF cookie so SPA requests can safely perform cookie-backed refresh/logout."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        return Response({"csrfToken": get_token(request)}, status=status.HTTP_200_OK)


class GoogleLoginView(APIView):
    """Verifies a Google ID token server-side and issues application JWT credentials."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_google"

    def post(self, request):
        serializer = GoogleLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            claims = verify_google_id_token(serializer.validated_data["token"])
            user, created = get_or_create_google_user(claims)
        except GoogleAuthError as exc:
            return Response(
                {"detail": str(exc), "code": exc.code},
                status=exc.status_code,
            )
        except OperationalError:
            logger.exception("Database error during Google login.")
            return Response(
                {
                    "detail": "Database is unavailable. Please configure MySQL environment variables and run migrations.",
                    "code": "database_unavailable",
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        if not user.is_active:
            return Response(
                {"detail": "This account is inactive.", "code": "account_inactive"},
                status=status.HTTP_403_FORBIDDEN,
            )

        refresh = RefreshToken.for_user(user)
        update_last_login(None, user)

        response = Response(
            {
                "access": str(refresh.access_token),
                "token_type": "Bearer",
                "expires_in": _access_ttl_seconds(),
                "created": created,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )
        _set_refresh_cookie(response, str(refresh))
        # Ensure CSRF cookie is also present for subsequent refresh/logout calls
        get_token(request)
        return response


class EmailRegisterView(APIView):
    """Registers a new email/password account in MySQL and issues JWT credentials."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_login"

    def post(self, request):
        serializer = EmailRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        try:
            if User.objects.filter(email__iexact=data["email"]).exists():
                return Response(
                    {"detail": "An account with this email already exists. Please sign in."},
                    status=status.HTTP_409_CONFLICT,
                )

            user = User.objects.create_user(
                email=data["email"],
                password=data["password"],
                full_name=data["full_name"],
                signature_mood=data.get("signature_mood", "Warm & Amber"),
                auth_provider="local",
                email_verified=False,
            )
            refresh = RefreshToken.for_user(user)
            update_last_login(None, user)
        except OperationalError:
            logger.exception("Database error during email registration.")
            return Response(
                {
                    "detail": "Database is unavailable. Please configure MySQL environment variables and run migrations.",
                    "code": "database_unavailable",
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        response = Response(
            {
                "access": str(refresh.access_token),
                "token_type": "Bearer",
                "expires_in": _access_ttl_seconds(),
                "created": True,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )
        _set_refresh_cookie(response, str(refresh))
        get_token(request)
        return response


class EmailLoginView(APIView):
    """Authenticates an email/password account and issues JWT credentials."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_login"

    def post(self, request):
        serializer = EmailLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]
        password = serializer.validated_data["password"]

        try:
            user = User.objects.filter(email__iexact=email).first()
            if user is None:
                return Response(
                    {"detail": "Invalid email or password."},
                    status=status.HTTP_401_UNAUTHORIZED,
                )
            if not user.has_usable_password():
                return Response(
                    {"detail": "This account uses Google Sign-In. Please continue with Google."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            if not user.check_password(password):
                return Response(
                    {"detail": "Invalid email or password."},
                    status=status.HTTP_401_UNAUTHORIZED,
                )
            if not user.is_active:
                return Response(
                    {"detail": "This account is inactive."},
                    status=status.HTTP_403_FORBIDDEN,
                )

            refresh = RefreshToken.for_user(user)
            update_last_login(None, user)
        except OperationalError:
            logger.exception("Database error during email login.")
            return Response(
                {
                    "detail": "Database is unavailable. Please configure MySQL environment variables and run migrations.",
                    "code": "database_unavailable",
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        response = Response(
            {
                "access": str(refresh.access_token),
                "token_type": "Bearer",
                "expires_in": _access_ttl_seconds(),
                "created": False,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )
        _set_refresh_cookie(response, str(refresh))
        get_token(request)
        return response


class TokenRefreshCookieView(APIView):
    """Refreshes the application access token using the HttpOnly refresh cookie (or body fallback)."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_refresh"

    def post(self, request):
        cookie_token = request.COOKIES.get(settings.JWT_REFRESH_COOKIE_NAME)
        body_token = request.data.get("refresh") if isinstance(request.data, dict) else None

        if cookie_token and not body_token:
            _enforce_csrf(request)
            raw_refresh = cookie_token
        elif body_token:
            raw_refresh = str(body_token).strip()
        else:
            return Response(
                {"detail": "Refresh token not provided.", "code": "refresh_missing"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        serializer = TokenRefreshSerializer(data={"refresh": raw_refresh})
        try:
            serializer.is_valid(raise_exception=True)
        except TokenError:
            resp = Response(
                {"detail": "Refresh token is invalid or expired.", "code": "refresh_invalid"},
                status=status.HTTP_401_UNAUTHORIZED,
            )
            _clear_refresh_cookie(resp)
            return resp

        data = serializer.validated_data
        resp = Response(
            {
                "access": data["access"],
                "token_type": "Bearer",
                "expires_in": _access_ttl_seconds(),
            },
            status=status.HTTP_200_OK,
        )
        if "refresh" in data:
            _set_refresh_cookie(resp, data["refresh"])
        return resp


class TokenVerifyCustomView(APIView):
    """Verifies an application JWT access/refresh token."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_verify"

    def post(self, request):
        serializer = TokenVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        raw_token = serializer.validated_data.get("token")

        if not raw_token:
            auth_header = request.headers.get("Authorization", "")
            if auth_header.startswith("Bearer "):
                raw_token = auth_header[7:].strip()

        if not raw_token:
            return Response(
                {"valid": False, "detail": "Token is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            token = UntypedToken(raw_token)
            user_id = token.get(settings.SIMPLE_JWT["USER_ID_CLAIM"])
            user = User.objects.filter(pk=user_id, is_active=True).first()
            if not user:
                return Response(
                    {"valid": False, "detail": "Token user is inactive or does not exist."},
                    status=status.HTTP_401_UNAUTHORIZED,
                )
        except TokenError:
            return Response(
                {"valid": False, "detail": "Token is invalid or expired."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(
            {
                "valid": True,
                "user_id": user.pk,
                "token_type": token.get("token_type", "access"),
            },
            status=status.HTTP_200_OK,
        )


class LogoutView(APIView):
    """Logs out the authenticated user, blacklists the refresh token, and clears the cookie."""

    permission_classes = (IsAuthenticated,)

    def post(self, request):
        cookie_token = request.COOKIES.get(settings.JWT_REFRESH_COOKIE_NAME)
        serializer = LogoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        body_token = serializer.validated_data.get("refresh")

        if cookie_token and not body_token:
            _enforce_csrf(request)
            raw_refresh = cookie_token
        else:
            raw_refresh = body_token or cookie_token

        if raw_refresh:
            try:
                token = RefreshToken(raw_refresh)
                token_user_id = token.get(settings.SIMPLE_JWT["USER_ID_CLAIM"])
                if str(token_user_id) != str(request.user.pk):
                    return Response(
                        {"detail": "Token does not belong to the authenticated user."},
                        status=status.HTTP_403_FORBIDDEN,
                    )
                token.blacklist()
            except TokenError:
                pass

        resp = Response({"detail": "Successfully logged out."}, status=status.HTTP_200_OK)
        _clear_refresh_cookie(resp)
        return resp


class MeView(APIView):
    """Reads or safely updates the authenticated user's own profile."""

    permission_classes = (IsAuthenticated,)

    def get(self, request):
        return Response(UserProfileSerializer(request.user).data, status=status.HTTP_200_OK)

    def patch(self, request):
        serializer = UserProfileUpdateSerializer(
            request.user, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(UserProfileSerializer(request.user).data, status=status.HTTP_200_OK)


class SessionStatusView(APIView):
    """Non-erroring session restore endpoint for SPA boot (avoids 401 noise for guests)."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        cookie_token = request.COOKIES.get(settings.JWT_REFRESH_COOKIE_NAME)
        if not cookie_token:
            return Response({"authenticated": False}, status=status.HTTP_200_OK)

        serializer = TokenRefreshSerializer(data={"refresh": cookie_token})
        try:
            serializer.is_valid(raise_exception=True)
            data = serializer.validated_data
            token_obj = UntypedToken(data["access"])
            user = User.objects.filter(
                pk=token_obj.get(settings.SIMPLE_JWT["USER_ID_CLAIM"]),
                is_active=True,
            ).first()
            if not user:
                raise TokenError("User inactive")
        except TokenError:
            resp = Response({"authenticated": False}, status=status.HTTP_200_OK)
            _clear_refresh_cookie(resp)
            return resp

        resp = Response(
            {
                "authenticated": True,
                "access": data["access"],
                "token_type": "Bearer",
                "expires_in": _access_ttl_seconds(),
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )
        if "refresh" in data:
            _set_refresh_cookie(resp, data["refresh"])
        return resp


class GoogleLinkAccountView(APIView):
    """Allows an authenticated user to safely link a verified Google identity to their account."""

    permission_classes = (IsAuthenticated,)
    throttle_scope = "auth_google"

    def post(self, request):
        serializer = GoogleLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            claims = verify_google_id_token(serializer.validated_data["token"])
        except GoogleAuthError as exc:
            return Response({"detail": str(exc), "code": exc.code}, status=exc.status_code)

        sub = claims["sub"]
        if User.objects.filter(google_sub=sub).exclude(pk=request.user.pk).exists():
            return Response(
                {"detail": "This Google account is already linked to another user."},
                status=status.HTTP_409_CONFLICT,
            )
        if request.user.google_sub and request.user.google_sub != sub:
            return Response(
                {"detail": "Your account is already linked to a different Google identity."},
                status=status.HTTP_409_CONFLICT,
            )

        request.user.google_sub = sub
        request.user.email_verified = True
        if not request.user.avatar_url and claims.get("avatar_url"):
            request.user.avatar_url = claims["avatar_url"]
        request.user.save(update_fields=["google_sub", "email_verified", "avatar_url", "updated_at"])
        return Response(UserProfileSerializer(request.user).data, status=status.HTTP_200_OK)


class HealthView(APIView):
    """Public application liveness endpoint (never exposes internal secrets)."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def get(self, request):
        return Response(
            {"status": "ok", "service": "meridian-mystics-api"},
            status=status.HTTP_200_OK,
        )


class DatabaseHealthView(APIView):
    """Protected database connectivity verification without exposing credentials or host details."""

    permission_classes = (IsAuthenticated,)

    def get(self, request):
        conn = connections["default"]
        try:
            conn.ensure_connection()
            with conn.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()
        except OperationalError:
            logger.error("Database connectivity health check failed.")
            return Response(
                {"status": "error", "database": "unavailable"},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        return Response(
            {
                "status": "ok",
                "database": "connected",
                "vendor": conn.vendor,
            },
            status=status.HTTP_200_OK,
        )


class PasswordResetRequestView(APIView):
    """Sends a password reset email when an email/password account exists (always returns 200 to prevent enumeration)."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_login"

    def post(self, request):
        email = str((request.data or {}).get("email") or "").strip().lower()
        if email:
            user = User.objects.filter(email__iexact=email, is_active=True).first()
            if user:
                uid = urlsafe_base64_encode(force_bytes(user.pk))
                token = default_token_generator.make_token(user)
                base_url = (settings.FRONTEND_URL or "https://meridian-mystics.vercel.app").rstrip("/")
                reset_url = f"{base_url}/login?reset_uid={uid}&reset_token={token}"
                send_password_reset_email(user, reset_url)
        return Response(
            {"detail": "If an account exists for that email, a reset link has been sent."},
            status=status.HTTP_200_OK,
        )


class PasswordResetConfirmView(APIView):
    """Validates a password reset token and updates the user's password."""

    permission_classes = (AllowAny,)
    authentication_classes = ()
    throttle_scope = "auth_login"

    def post(self, request):
        data = request.data or {}
        uid = str(data.get("uid") or "").strip()
        token = str(data.get("token") or "").strip()
        new_password = str(data.get("password") or "")
        if not uid or not token or not new_password:
            return Response({"detail": "Reset link and new password are required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user_id = force_str(urlsafe_base64_decode(uid))
            user = User.objects.get(pk=user_id, is_active=True)
        except Exception:
            return Response({"detail": "Invalid or expired reset link."}, status=status.HTTP_400_BAD_REQUEST)

        if not default_token_generator.check_token(user, token):
            return Response({"detail": "Invalid or expired reset link."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            validate_password(new_password, user=user)
        except DjangoValidationError as exc:
            return Response({"detail": " ".join(exc.messages)}, status=status.HTTP_400_BAD_REQUEST)

        user.set_password(new_password)
        user.save(update_fields=["password"])
        return Response({"detail": "Password updated. You can now sign in."}, status=status.HTTP_200_OK)
