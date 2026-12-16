from django.urls import path

from .views import (
    AuthConfigView,
    CsrfTokenView,
    DatabaseHealthView,
    EmailLoginView,
    EmailRegisterView,
    GoogleLinkAccountView,
    GoogleLoginView,
    HealthView,
    LogoutView,
    MeView,
    PasswordResetConfirmView,
    PasswordResetRequestView,
    SessionStatusView,
    TokenRefreshCookieView,
    TokenVerifyCustomView,
)

urlpatterns = [
    path("auth/config/", AuthConfigView.as_view(), name="auth-config"),
    path("auth/csrf/", CsrfTokenView.as_view(), name="auth-csrf"),
    path("auth/session/", SessionStatusView.as_view(), name="auth-session"),
    path("auth/google/", GoogleLoginView.as_view(), name="auth-google"),
    path("auth/google/link/", GoogleLinkAccountView.as_view(), name="auth-google-link"),
    path("auth/register/", EmailRegisterView.as_view(), name="auth-register"),
    path("auth/login/", EmailLoginView.as_view(), name="auth-login"),
    path("auth/password-reset/request/", PasswordResetRequestView.as_view(), name="auth-password-reset-request"),
    path("auth/password-reset/confirm/", PasswordResetConfirmView.as_view(), name="auth-password-reset-confirm"),
    path("auth/token/refresh/", TokenRefreshCookieView.as_view(), name="auth-token-refresh"),
    path("auth/token/verify/", TokenVerifyCustomView.as_view(), name="auth-token-verify"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/me/", MeView.as_view(), name="auth-me"),
    path("health/", HealthView.as_view(), name="health"),
    path("health/database/", DatabaseHealthView.as_view(), name="health-database"),
]
