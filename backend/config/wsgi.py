"""WSGI config for Meridian Mystics project."""
import os
from pathlib import Path

from django.core.wsgi import get_wsgi_application
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent.parent / ".env")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()

# If running on Vercel without Cloud MySQL configured yet, initialize the ephemeral /tmp SQLite schema once on cold start.
from django.conf import settings as _settings  # noqa: E402

if getattr(_settings, "ON_VERCEL", False) and _settings.DATABASES["default"]["ENGINE"].endswith("sqlite3"):
    try:
        from django.core.management import call_command
        from django.db import connections

        conn = connections["default"]
        if "mm_users" not in conn.introspection.table_names():
            call_command("migrate", verbosity=0, interactive=False)
    except Exception:
        pass
