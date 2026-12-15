# Production Deployment Guide

## 1. Required Production Environment Variables
Configure these in your hosting environment (never commit `.env`):

```dotenv
DJANGO_SECRET_KEY=<50+-char-cryptographically-random-secret>
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=api.your-domain.com,your-domain.com

DB_ENGINE=django.db.backends.mysql
DB_NAME=<production_db_name>
DB_USER=<production_db_user>
DB_PASSWORD=<production_db_password>
DB_HOST=<mysql_host>
DB_PORT=3306

GOOGLE_CLIENT_ID=<your-production-client-id.apps.googleusercontent.com>

JWT_ACCESS_TOKEN_LIFETIME_MINUTES=15
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7
JWT_REFRESH_COOKIE_NAME=mm_refresh_token
JWT_REFRESH_COOKIE_SAMESITE=Lax

CORS_ALLOWED_ORIGINS=https://your-domain.com
CSRF_TRUSTED_ORIGINS=https://your-domain.com
FRONTEND_URL=https://your-domain.com
```

> Note: When `DJANGO_DEBUG=False`, `backend/config/settings.py` automatically enforces `SECURE_SSL_REDIRECT=True`, `SESSION_COOKIE_SECURE=True`, `CSRF_COOKIE_SECURE=True`, `JWT_REFRESH_COOKIE_SECURE=True`, HSTS (`1 year`), and `SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")`.

## 2. Google OAuth Production Checklist
- Add `https://your-domain.com` to **Authorized JavaScript origins** in Google Cloud Console.
- Publish the OAuth consent screen from **Testing** to **In production** so all users can sign in.

## 3. MySQL & WSGI Startup
1. Install dependencies:
   ```bash
   pip install -r backend/requirements.txt gunicorn
   ```
2. Apply migrations against production MySQL:
   ```bash
   python backend/manage.py migrate --noinput
   python backend/manage.py check --deploy
   ```
3. Run Gunicorn from `backend/`:
   ```bash
   gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
   ```

## 5. Deploying on Vercel (Frontend + Django Serverless API)
This repository includes [vercel.json](vercel.json), [api/index.py](api/index.py), and root [requirements.txt](requirements.txt) (using pure-Python `PyMySQL`) so you can deploy directly on Vercel:

1. **Provision a Cloud MySQL Database** (Vercel does not host MySQL locally — use Aiven, Railway, PlanetScale, TiDB Cloud, or AWS RDS) and note `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
2. **Import the repository in Vercel** (or run `npx vercel --prod` from the project root).
3. **Add Environment Variables in Vercel → Project Settings → Environment Variables:**
   - `DJANGO_SECRET_KEY` = `<50+-char random secret>`
   - `DJANGO_DEBUG` = `False`
   - `DJANGO_ALLOWED_HOSTS` = `.vercel.app`
   - `DB_ENGINE` = `django.db.backends.mysql`
   - `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`
   - `GOOGLE_CLIENT_ID` = `<your-client-id.apps.googleusercontent.com>`
   - `CORS_ALLOWED_ORIGINS` = `https://<your-project>.vercel.app`
   - `CSRF_TRUSTED_ORIGINS` = `https://<your-project>.vercel.app`
   - `FRONTEND_URL` = `https://<your-project>.vercel.app`
4. **Run MySQL Migrations** once from your machine pointing `.env` (or env vars) to your cloud MySQL database:
   ```powershell
   backend\.venv\Scripts\python.exe backend\manage.py migrate
   ```
5. **Update Google Cloud Console:** Add `https://<your-project>.vercel.app` to **Authorized JavaScript origins** under your OAuth 2.0 Web Client.
6. **Deploy:** Push to `main` (or run `npx vercel --prod`) and verify `https://<your-project>.vercel.app/api/health/`.
