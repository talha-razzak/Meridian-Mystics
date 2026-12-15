import time
from datetime import timedelta
from unittest.mock import patch

from django.conf import settings
from django.contrib.auth import get_user_model
from django.db import IntegrityError, OperationalError, transaction
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken

User = get_user_model()

TEST_GOOGLE_CLIENT_ID = "1234567890-testclient.apps.googleusercontent.com"


def _mock_google_payload(**overrides):
    now = int(time.time())
    payload = {
        "iss": "https://accounts.google.com",
        "aud": TEST_GOOGLE_CLIENT_ID,
        "sub": "google-sub-10001",
        "email": "collector@example.com",
        "email_verified": True,
        "name": "Aria Kapoor",
        "given_name": "Aria",
        "family_name": "Kapoor",
        "picture": "https://lh3.googleusercontent.com/a/example",
        "locale": "en",
        "iat": now,
        "exp": now + 3600,
    }
    payload.update(overrides)
    return payload


@override_settings(
    GOOGLE_CLIENT_ID=TEST_GOOGLE_CLIENT_ID,
    ALLOW_TRUSTED_GOOGLE_EMAIL_LINK=False,
)
class GoogleOAuthAndJWTTests(APITestCase):
    def setUp(self):
        self.client = APIClient(enforce_csrf_checks=True)

    def _get_csrf(self):
        res = self.client.get("/api/auth/csrf/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        return res.cookies["csrftoken"].value

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_valid_google_login_creates_user_and_sets_httponly_cookie(self, mock_verify):
        mock_verify.return_value = _mock_google_payload()
        res = self.client.post("/api/auth/google/", {"id_token": "valid-google-token"}, format="json")

        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertTrue(res.data["created"])
        self.assertIn("access", res.data)
        self.assertNotIn("refresh", res.data)
        self.assertEqual(res.data["user"]["email"], "collector@example.com")
        self.assertEqual(res.data["user"]["google_sub"], "google-sub-10001")

        cookie = res.cookies.get(settings.JWT_REFRESH_COOKIE_NAME)
        self.assertIsNotNone(cookie)
        self.assertTrue(cookie["httponly"])

        user = User.objects.get(google_sub="google-sub-10001")
        self.assertFalse(user.has_usable_password())
        self.assertTrue(user.email_verified)
        self.assertEqual(User._meta.db_table, "mm_users")

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_existing_google_user_authenticates_without_duplicate(self, mock_verify):
        User.objects.create_user(
            email="collector@example.com",
            google_sub="google-sub-10001",
            full_name="Old Name",
            email_verified=True,
        )
        mock_verify.return_value = _mock_google_payload(name="Updated Aria")

        res = self.client.post("/api/auth/google/", {"id_token": "valid-token"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertFalse(res.data["created"])
        self.assertEqual(User.objects.count(), 1)
        self.assertEqual(User.objects.first().full_name, "Updated Aria")

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_invalid_or_expired_google_token_rejected(self, mock_verify):
        mock_verify.side_effect = ValueError("Token expired")
        res = self.client.post("/api/auth/google/", {"id_token": "expired-token"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(User.objects.count(), 0)

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_wrong_audience_or_issuer_rejected(self, mock_verify):
        mock_verify.return_value = _mock_google_payload(aud="wrong-client-id")
        res = self.client.post("/api/auth/google/", {"id_token": "bad-aud"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

        mock_verify.return_value = _mock_google_payload(iss="https://evil.example.com")
        res2 = self.client.post("/api/auth/google/", {"id_token": "bad-iss"}, format="json")
        self.assertEqual(res2.status_code, status.HTTP_401_UNAUTHORIZED)

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_unverified_email_rejected(self, mock_verify):
        mock_verify.return_value = _mock_google_payload(email_verified=False)
        res = self.client.post("/api/auth/google/", {"id_token": "unverified"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(User.objects.count(), 0)

    @override_settings(GOOGLE_CLIENT_ID="CHANGE_ME")
    def test_unconfigured_google_client_id_returns_503(self):
        res = self.client.post("/api/auth/google/", {"id_token": "any"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_existing_unlinked_email_not_automatically_linked(self, mock_verify):
        User.objects.create_user(
            email="collector@example.com",
            password="StrongLocalPassword!1",
            google_sub=None,
            auth_provider="local",
            email_verified=False,
        )
        mock_verify.return_value = _mock_google_payload()
        res = self.client.post("/api/auth/google/", {"id_token": "valid-token"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_409_CONFLICT)
        self.assertIsNone(User.objects.get(email="collector@example.com").google_sub)

    def test_model_unique_constraints(self):
        User.objects.create_user(email="u1@example.com", google_sub="sub-1")
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                User.objects.create_user(email="u2@example.com", google_sub="sub-1")
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                User.objects.create_user(email="u1@example.com", google_sub="sub-2")

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_jwt_protected_me_refresh_rotation_verify_and_logout(self, mock_verify):
        mock_verify.return_value = _mock_google_payload()
        login_res = self.client.post("/api/auth/google/", {"id_token": "valid"}, format="json")
        self.assertEqual(login_res.status_code, status.HTTP_200_OK)
        access = login_res.data["access"]
        first_refresh = login_res.cookies[settings.JWT_REFRESH_COOKIE_NAME].value

        # Protected endpoint rejects anonymous
        anon_res = APIClient().get("/api/auth/me/")
        self.assertEqual(anon_res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Authenticated /api/auth/me/
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        me_res = self.client.get("/api/auth/me/")
        self.assertEqual(me_res.status_code, status.HTTP_200_OK)
        self.assertEqual(me_res.data["email"], "collector@example.com")

        # Mass assignment protection on PATCH /api/auth/me/
        csrf = self._get_csrf()
        patch_res = self.client.patch(
            "/api/auth/me/",
            {
                "signature_mood": "Floral",
                "is_staff": True,
                "google_sub": "hijacked-sub",
                "email": "hijack@example.com",
            },
            format="json",
            HTTP_X_CSRFTOKEN=csrf,
        )
        self.assertEqual(patch_res.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_res.data["signature_mood"], "Floral")
        user = User.objects.get(email="collector@example.com")
        self.assertFalse(user.is_staff)
        self.assertEqual(user.google_sub, "google-sub-10001")

        # Verify token endpoint
        verify_res = self.client.post("/api/auth/token/verify/", {"token": access}, format="json", HTTP_X_CSRFTOKEN=csrf)
        self.assertEqual(verify_res.status_code, status.HTTP_200_OK)
        self.assertTrue(verify_res.data["valid"])

        # Refresh rotation using HttpOnly cookie + CSRF
        refresh_res = self.client.post("/api/auth/token/refresh/", {}, format="json", HTTP_X_CSRFTOKEN=csrf)
        self.assertEqual(refresh_res.status_code, status.HTTP_200_OK)
        self.assertIn("access", refresh_res.data)
        rotated_refresh = refresh_res.cookies[settings.JWT_REFRESH_COOKIE_NAME].value
        self.assertNotEqual(rotated_refresh, first_refresh)

        # Replaying old rotated refresh token is rejected (use separate client so active cookie jar stays intact for logout test)
        replay_res = APIClient().post(
            "/api/auth/token/refresh/",
            {"refresh": first_refresh},
            format="json",
        )
        self.assertEqual(replay_res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Logout blacklists rotated refresh token and clears cookie
        logout_res = self.client.post("/api/auth/logout/", {}, format="json", HTTP_X_CSRFTOKEN=csrf)
        self.assertEqual(logout_res.status_code, status.HTTP_200_OK)
        self.assertEqual(logout_res.cookies[settings.JWT_REFRESH_COOKIE_NAME].value, "")

        # Refresh after logout fails
        post_logout_refresh = self.client.post(
            "/api/auth/token/refresh/",
            {"refresh": rotated_refresh},
            format="json",
            HTTP_X_CSRFTOKEN=csrf,
        )
        self.assertEqual(post_logout_refresh.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_expired_access_token_rejected(self):
        user = User.objects.create_user(email="exp@example.com", google_sub="sub-exp")
        tok = AccessToken.for_user(user)
        tok.set_exp(lifetime=timedelta(seconds=-10))
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f"Bearer {str(tok)}")
        self.assertEqual(client.get("/api/auth/me/").status_code, status.HTTP_401_UNAUTHORIZED)
        verify_res = client.post("/api/auth/token/verify/", {"token": str(tok)}, format="json")
        self.assertEqual(verify_res.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_health_and_protected_database_health(self):
        pub_res = self.client.get("/api/health/")
        self.assertEqual(pub_res.status_code, status.HTTP_200_OK)
        self.assertEqual(pub_res.data["status"], "ok")

        # Database health requires auth
        self.assertEqual(self.client.get("/api/health/database/").status_code, status.HTTP_401_UNAUTHORIZED)

        user = User.objects.create_user(email="health@example.com", google_sub="sub-health")
        token = str(RefreshToken.for_user(user).access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        db_res = self.client.get("/api/health/database/")
        self.assertEqual(db_res.status_code, status.HTTP_200_OK)
        self.assertEqual(db_res.data["database"], "connected")

        with patch("accounts.views.connections") as mock_conns:
            mock_conns.__getitem__.return_value.ensure_connection.side_effect = OperationalError("DB down")
            err_res = self.client.get("/api/health/database/")
            self.assertEqual(err_res.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)
            self.assertNotIn("DB down", str(err_res.data))

    def test_email_register_and_login_flow(self):
        reg_res = self.client.post(
            "/api/auth/register/",
            {
                "full_name": "Meera Sen",
                "email": "meera@example.com",
                "password": "StrongPassword123",
                "signature_mood": "Floral",
            },
            format="json",
        )
        self.assertEqual(reg_res.status_code, status.HTTP_201_CREATED)
        self.assertIn("access", reg_res.data)
        self.assertEqual(reg_res.data["user"]["email"], "meera@example.com")
        self.assertIsNotNone(reg_res.cookies.get(settings.JWT_REFRESH_COOKIE_NAME))

        # Duplicate email rejected
        dup_res = self.client.post(
            "/api/auth/register/",
            {
                "full_name": "Meera Two",
                "email": "meera@example.com",
                "password": "StrongPassword123",
            },
            format="json",
        )
        self.assertEqual(dup_res.status_code, status.HTTP_409_CONFLICT)

        # Wrong password rejected
        bad_login = self.client.post(
            "/api/auth/login/",
            {"email": "meera@example.com", "password": "WrongPassword"},
            format="json",
        )
        self.assertEqual(bad_login.status_code, status.HTTP_401_UNAUTHORIZED)

        # Valid login succeeds
        ok_login = self.client.post(
            "/api/auth/login/",
            {"email": "meera@example.com", "password": "StrongPassword123"},
            format="json",
        )
        self.assertEqual(ok_login.status_code, status.HTTP_200_OK)
        self.assertIn("access", ok_login.data)

    @patch("accounts.authentication.google_id_token.verify_oauth2_token")
    def test_session_endpoint_and_google_account_linking(self, mock_verify):
        # Guest session returns 200 authenticated=False (no 401 noise)
        guest_sess = self.client.get("/api/auth/session/")
        self.assertEqual(guest_sess.status_code, status.HTTP_200_OK)
        self.assertFalse(guest_sess.data["authenticated"])

        # Register local user & verify /api/auth/session/ restores session via HttpOnly cookie
        reg_res = self.client.post(
            "/api/auth/register/",
            {"full_name": "Local User", "email": "local@example.com", "password": "StrongPassword999"},
            format="json",
        )
        self.assertEqual(reg_res.status_code, status.HTTP_201_CREATED)
        sess_res = self.client.get("/api/auth/session/")
        self.assertEqual(sess_res.status_code, status.HTTP_200_OK)
        self.assertTrue(sess_res.data["authenticated"])
        self.assertIn("access", sess_res.data)

        # Authenticated local user can explicitly link Google identity
        mock_verify.return_value = _mock_google_payload(sub="linked-sub-1", email="local@example.com")
        csrf = self._get_csrf()
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {sess_res.data['access']}")
        link_res = self.client.post(
            "/api/auth/google/link/",
            {"id_token": "valid-link-token"},
            format="json",
            HTTP_X_CSRFTOKEN=csrf,
        )
        self.assertEqual(link_res.status_code, status.HTTP_200_OK)
        self.assertEqual(link_res.data["google_sub"], "linked-sub-1")
