"""Django settings for Meridian Mystics backend."""
import os
import secrets
import sys
from datetime import timedelta
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent

load_dotenv(PROJECT_ROOT / ".env")


def _env_bool(name: str, default: bool = False) -> bool:
    val = os.getenv(name)
    if val is None:
        return default
    return val.strip().lower() in {"1", "true", "yes", "on"}


def _env_list(name: str, default: list[str]) -> list[str]:
    raw = os.getenv(name, "")
    items = [item.strip() for item in raw.split(",") if item.strip()]
    return items or default


DEBUG = _env_bool("DJANGO_DEBUG", default=False)
RUNNING_TESTS = "test" in sys.argv
ON_VERCEL = bool(os.getenv("VERCEL"))
OFFLINE_MGMT_CMD = any(cmd in sys.argv for cmd in ("test", "makemigrations", "check"))

_raw_secret = os.getenv("DJANGO_SECRET_KEY", "").strip()
if not _raw_secret or _raw_secret == "CHANGE_ME":
    if not DEBUG and not RUNNING_TESTS:
        raise ImproperlyConfigured(
            "DJANGO_SECRET_KEY must be set to a secure random value when DJANGO_DEBUG=False."
        )
    # Dev/test ephemeral secret when .env still contains the placeholder
    SECRET_KEY = os.environ.setdefault("_MM_DEV_EPHEMERAL_SECRET", secrets.token_urlsafe(48))
else:
    SECRET_KEY = _raw_secret

ALLOWED_HOSTS = _env_list("DJANGO_ALLOWED_HOSTS", ["localhost", "127.0.0.1"])
_vercel_url = os.getenv("VERCEL_URL", "").strip()
if _vercel_url and _vercel_url not in ALLOWED_HOSTS:
    ALLOWED_HOSTS.append(_vercel_url)
if os.getenv("VERCEL") and ".vercel.app" not in ALLOWED_HOSTS:
    ALLOWED_HOSTS.append(".vercel.app")

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "corsheaders",
    "rest_framework",
    "rest_framework_simplejwt.token_blacklist",
    "accounts",
    "store",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [PROJECT_ROOT],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

# Database configuration (MySQL primary; in-memory SQLite fallback only for test runner if MySQL credentials are still placeholders)
DB_ENGINE = os.getenv("DB_ENGINE", "django.db.backends.mysql").strip() or "django.db.backends.mysql"
DB_NAME = os.getenv("DB_NAME", "CHANGE_ME").strip()
DB_USER = os.getenv("DB_USER", "CHANGE_ME").strip()
DB_PASSWORD = os.getenv("DB_PASSWORD", "CHANGE_ME").strip()
DB_HOST = os.getenv("DB_HOST", "localhost").strip()
DB_PORT = os.getenv("DB_PORT", "3306").strip()

_mysql_unconfigured = (
    DB_NAME in {"", "CHANGE_ME"}
    or DB_USER in {"", "CHANGE_ME"}
    or DB_PASSWORD in {"", "CHANGE_ME"}
)

if _mysql_unconfigured:
    if not DEBUG and not RUNNING_TESTS and not ON_VERCEL:
        raise ImproperlyConfigured(
            "MySQL credentials (DB_NAME, DB_USER, DB_PASSWORD) must be configured in .env when DJANGO_DEBUG=False."
        )
    _sqlite_name = (
        ":memory:"
        if RUNNING_TESTS
        else ("/tmp/mm_vercel_dev.sqlite3" if ON_VERCEL else BASE_DIR / "db.sqlite3")
    )
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": _sqlite_name,
        }
    }
else:
    db_config = {
        "ENGINE": DB_ENGINE,
        "NAME": DB_NAME,
        "USER": DB_USER,
        "PASSWORD": DB_PASSWORD,
        "HOST": DB_HOST,
        "PORT": DB_PORT,
        "CONN_MAX_AGE": 60,
        "CONN_HEALTH_CHECKS": True,
    }
    if DB_ENGINE == "django.db.backends.mysql":
        mysql_opts = {
            "charset": "utf8mb4",
            "connect_timeout": 10,
            "init_command": "SET sql_mode='STRICT_TRANS_TABLES'",
        }
        _db_ssl_ca = os.getenv("DB_SSL_CA", "").strip()
        if _db_ssl_ca:
            mysql_opts["ssl"] = {"ca": _db_ssl_ca}
        elif _env_bool("DB_SSL", default=False):
            mysql_opts["ssl"] = {"ssl_mode": "REQUIRED"}
        db_config["OPTIONS"] = mysql_opts
    DATABASES = {"default": db_config}

AUTH_USER_MODEL = "accounts.User"

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# Google OAuth 2.0 (Google Identity Services)
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "").strip()
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "").strip()
ALLOW_TRUSTED_GOOGLE_EMAIL_LINK = _env_bool("ALLOW_TRUSTED_GOOGLE_EMAIL_LINK", default=False)

# Django REST Framework
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": (
        "rest_framework.permissions.IsAuthenticated",
    ),
    "DEFAULT_THROTTLE_CLASSES": (
        "rest_framework.throttling.AnonRateThrottle",
        "rest_framework.throttling.UserRateThrottle",
        "rest_framework.throttling.ScopedRateThrottle",
    ),
    "DEFAULT_THROTTLE_RATES": {
        "anon": "60/min",
        "user": "200/min",
        "auth_google": "15/min",
        "auth_login": "15/min",
        "auth_refresh": "30/min",
        "auth_verify": "30/min",
    },
    "DEFAULT_RENDERER_CLASSES": (
        "rest_framework.renderers.JSONRenderer",
    ),
}

# Simple JWT
_access_minutes = max(1, int(os.getenv("JWT_ACCESS_TOKEN_LIFETIME_MINUTES", "15")))
_refresh_days = max(1, int(os.getenv("JWT_REFRESH_TOKEN_LIFETIME_DAYS", "7")))

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=_access_minutes),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=_refresh_days),
    "ROTATE_REFRESH_TOKENS": True,
    "BLACKLIST_AFTER_ROTATION": True,
    "UPDATE_LAST_LOGIN": True,
    "ALGORITHM": "HS256",
    "SIGNING_KEY": SECRET_KEY,
    "AUTH_HEADER_TYPES": ("Bearer",),
    "USER_ID_FIELD": "id",
    "USER_ID_CLAIM": "user_id",
}

JWT_REFRESH_COOKIE_NAME = os.getenv("JWT_REFRESH_COOKIE_NAME", "mm_refresh_token").strip() or "mm_refresh_token"
JWT_REFRESH_COOKIE_SAMESITE = os.getenv("JWT_REFRESH_COOKIE_SAMESITE", "Lax").strip() or "Lax"
JWT_REFRESH_COOKIE_SECURE = (not DEBUG) or ON_VERCEL
JWT_REFRESH_COOKIE_PATH = "/api/auth/"

# CORS & CSRF
CORS_ALLOWED_ORIGINS = _env_list(
    "CORS_ALLOWED_ORIGINS",
    [
        "http://127.0.0.1:8000",
        "http://localhost:8000",
        "http://127.0.0.1:4173",
        "http://localhost:4173",
        "http://localhost:5173",
    ],
)
CORS_ALLOW_CREDENTIALS = True

CSRF_TRUSTED_ORIGINS = _env_list(
    "CSRF_TRUSTED_ORIGINS",
    CORS_ALLOWED_ORIGINS,
)
if _vercel_url:
    _vercel_origin = f"https://{_vercel_url}"
    if _vercel_origin not in CORS_ALLOWED_ORIGINS:
        CORS_ALLOWED_ORIGINS.append(_vercel_origin)
    if _vercel_origin not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append(_vercel_origin)

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://127.0.0.1:8000").strip()

# Security Headers
SECURE_CROSS_ORIGIN_OPENER_POLICY = "same-origin-allow-popups"
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"
CSRF_COOKIE_SAMESITE = "Lax"
SESSION_COOKIE_SAMESITE = "Lax"

if not DEBUG and not RUNNING_TESTS:
    SECURE_SSL_REDIRECT = _env_bool("DJANGO_SECURE_SSL_REDIRECT", default=True)
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = 31536000
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {
        "console": {"class": "logging.StreamHandler"},
    },
    "loggers": {
        "accounts": {
            "handlers": ["console"],
            "level": "INFO" if DEBUG else "WARNING",
        },
        "store": {
            "handlers": ["console"],
            "level": "INFO" if DEBUG else "WARNING",
        },
    },
}

# Email & UPI Configuration
EMAIL_HOST = os.getenv("EMAIL_HOST", "smtp.gmail.com").strip()
EMAIL_PORT = int(os.getenv("EMAIL_PORT", "587"))
EMAIL_USE_TLS = _env_bool("EMAIL_USE_TLS", default=True)
EMAIL_HOST_USER = os.getenv("EMAIL_HOST_USER", "").strip()
EMAIL_HOST_PASSWORD = os.getenv("EMAIL_HOST_PASSWORD", "").strip()
DEFAULT_FROM_EMAIL = os.getenv("DEFAULT_FROM_EMAIL", "").strip() or EMAIL_HOST_USER or "orders@meridianmystics.in"
EMAIL_BACKEND = (
    "django.core.mail.backends.smtp.EmailBackend"
    if (EMAIL_HOST_USER and EMAIL_HOST_PASSWORD and not RUNNING_TESTS)
    else "django.core.mail.backends.console.EmailBackend"
)
UPI_VPA = os.getenv("UPI_VPA", "fitjersey.in@ptyes").strip()
UPI_MERCHANT_NAME = os.getenv("UPI_MERCHANT_NAME", "Meridian Mystics").strip()
