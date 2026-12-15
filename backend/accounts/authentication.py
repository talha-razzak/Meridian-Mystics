"""Server-side Google Identity Services ID token verification and safe user resolution."""
import logging
from typing import Any

from django.conf import settings
from django.db import IntegrityError, transaction
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token

from .models import User

logger = logging.getLogger("accounts")

ALLOWED_GOOGLE_ISSUERS = {"accounts.google.com", "https://accounts.google.com"}


class GoogleAuthError(Exception):
    """Base exception for Google OAuth verification failures."""

    status_code = 401
    code = "google_auth_failed"


class GoogleConfigError(GoogleAuthError):
    """Raised when GOOGLE_CLIENT_ID is missing or left as a placeholder."""

    status_code = 503
    code = "google_not_configured"


class GoogleAccountConflictError(GoogleAuthError):
    """Raised when an email collides with a different or unlinked account."""

    status_code = 409
    code = "account_conflict"


def is_google_configured() -> bool:
    client_id = (getattr(settings, "GOOGLE_CLIENT_ID", "") or "").strip()
    return bool(client_id and client_id != "CHANGE_ME")


def verify_google_id_token(raw_token: str) -> dict[str, Any]:
    """Verify a Google ID token signature, issuer, audience, expiry, and email verification."""
    if not is_google_configured():
        raise GoogleConfigError(
            "Google authentication is not configured yet. Set GOOGLE_CLIENT_ID in .env."
        )

    token_str = (raw_token or "").strip()
    if not token_str or len(token_str) > 8192:
        raise GoogleAuthError("A valid Google ID token is required.")

    client_id = settings.GOOGLE_CLIENT_ID

    try:
        payload = google_id_token.verify_oauth2_token(
            token_str,
            google_requests.Request(),
            audience=client_id,
            clock_skew_in_seconds=10,
        )
    except ValueError as exc:
        logger.warning("Google ID token verification rejected: %s", type(exc).__name__)
        raise GoogleAuthError("Invalid, expired, or untrusted Google ID token.") from exc
    except Exception as exc:
        logger.error("Unexpected error contacting Google verification certs: %s", type(exc).__name__)
        raise GoogleAuthError("Unable to verify Google token at this time.") from exc

    issuer = payload.get("iss")
    if issuer not in ALLOWED_GOOGLE_ISSUERS:
        raise GoogleAuthError("Google token issuer is not valid.")

    audience = payload.get("aud")
    if audience != client_id:
        raise GoogleAuthError("Google token audience does not match this application.")

    if not payload.get("exp") or not payload.get("iat"):
        raise GoogleAuthError("Google token is missing required timestamp claims.")

    sub = str(payload.get("sub") or "").strip()
    email = str(payload.get("email") or "").strip().lower()
    email_verified = payload.get("email_verified") is True

    if not sub:
        raise GoogleAuthError("Google token does not contain a valid subject identifier.")
    if not email:
        raise GoogleAuthError("Google token does not contain an email address.")
    if not email_verified:
        raise GoogleAuthError("Your Google email address must be verified before signing in.")

    return {
        "sub": sub,
        "email": email,
        "email_verified": True,
        "full_name": str(payload.get("name") or "").strip()[:255],
        "given_name": str(payload.get("given_name") or "").strip()[:150],
        "family_name": str(payload.get("family_name") or "").strip()[:150],
        "avatar_url": str(payload.get("picture") or "").strip()[:500],
        "locale": str(payload.get("locale") or "").strip()[:32],
    }


def get_or_create_google_user(claims: dict[str, Any]) -> tuple[User, bool]:
    """Authenticate an existing Google user by 'sub' or safely create a new account."""
    sub = claims["sub"]
    email = claims["email"]

    with transaction.atomic():
        user = User.objects.select_for_update().filter(google_sub=sub).first()
        if user is not None:
            # Update only permitted Google profile metadata; never change google_sub.
            if user.email.lower() != email:
                email_owner = User.objects.filter(email__iexact=email).exclude(pk=user.pk).exists()
                if email_owner:
                    raise GoogleAccountConflictError(
                        "This Google email is already associated with another account."
                    )
                user.email = email

            user.full_name = claims["full_name"] or user.full_name
            user.given_name = claims["given_name"]
            user.family_name = claims["family_name"]
            user.avatar_url = claims["avatar_url"]
            user.locale = claims["locale"]
            user.email_verified = True
            user.save(
                update_fields=[
                    "email",
                    "full_name",
                    "given_name",
                    "family_name",
                    "avatar_url",
                    "locale",
                    "email_verified",
                    "updated_at",
                ]
            )
            return user, False

        existing_by_email = User.objects.select_for_update().filter(email__iexact=email).first()
        if existing_by_email is not None:
            if existing_by_email.google_sub and existing_by_email.google_sub != sub:
                raise GoogleAccountConflictError(
                    "An account with this email is already linked to a different Google identity."
                )
            if not getattr(settings, "ALLOW_TRUSTED_GOOGLE_EMAIL_LINK", False):
                raise GoogleAccountConflictError(
                    "An account with this email already exists without Google Sign-In linked."
                )
            existing_by_email.google_sub = sub
            existing_by_email.full_name = claims["full_name"] or existing_by_email.full_name
            existing_by_email.given_name = claims["given_name"] or existing_by_email.given_name
            existing_by_email.family_name = claims["family_name"] or existing_by_email.family_name
            existing_by_email.avatar_url = claims["avatar_url"] or existing_by_email.avatar_url
            existing_by_email.locale = claims["locale"] or existing_by_email.locale
            existing_by_email.email_verified = True
            existing_by_email.save()
            return existing_by_email, False

        try:
            new_user = User.objects.create_user(
                email=email,
                password=None,
                google_sub=sub,
                full_name=claims["full_name"] or email.split("@")[0],
                given_name=claims["given_name"],
                family_name=claims["family_name"],
                avatar_url=claims["avatar_url"],
                locale=claims["locale"],
                email_verified=True,
                auth_provider="google",
            )
            return new_user, True
        except IntegrityError as exc:
            raise GoogleAccountConflictError(
                "Duplicate account creation prevented. Please try signing in again."
            ) from exc
