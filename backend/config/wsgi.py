"""WSGI config for Meridian Mystics project."""
import logging
import os
from pathlib import Path

from django.core.wsgi import get_wsgi_application
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent.parent / ".env")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()

# On Vercel cold start, ensure tables exist if migrations haven't been run against the target DB yet.
from django.conf import settings as _settings  # noqa: E402

if getattr(_settings, "ON_VERCEL", False):
    try:
        from django.core.management import call_command
        from django.db import connections

        conn = connections["default"]
        tables = set(conn.introspection.table_names())
        if "mm_users" not in tables or "mm_orders" not in tables:
            call_command("migrate", verbosity=0, interactive=False)
    except Exception:
        logging.getLogger("accounts").exception("Cold-start migration check failed on Vercel.")
