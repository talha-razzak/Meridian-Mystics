# Authentication Setup Guide

## Architecture Overview
Meridian Mystics uses **Google Identity Services (GIS)** on the frontend paired with **Django REST Framework + Simple JWT** on the backend:

1. Frontend fetches `GET /api/auth/config/` to obtain the public `google_client_id` (no secrets exposed) and sets the CSRF cookie.
2. Google Identity Services renders the official Sign-In button inside `#page-login` (`#google-signin-btn`) and `#welcome-modal`.
3. After user consent, Google returns a signed JWT `credential` (ID token) to `handleGoogleCredentialResponse`.
4. Frontend sends `{ "id_token": "<credential>" }` to `POST /api/auth/google/`.
5. Backend verifies signature, issuer (`accounts.google.com` / `https://accounts.google.com`), audience (`GOOGLE_CLIENT_ID`), `exp`/`iat`, and `email_verified === true` via `google.oauth2.id_token.verify_oauth2_token`.
6. Backend looks up or creates the user in MySQL (`mm_users`) anchored by immutable `google_sub` (never auto-linking unverified/unproven local accounts).
7. Backend returns a short-lived `access` JWT (held **only in JS memory**) and sets the `refresh` JWT inside an **`HttpOnly`, `SameSite`, `Secure` (in production)** cookie (`mm_refresh_token`).

## Localhost Testing
1. Configure `.env` with `GOOGLE_CLIENT_ID`, `DJANGO_SECRET_KEY`, and your MySQL credentials (see `AUTH.md`).
2. Run migrations:
   ```powershell
   backend\.venv\Scripts\python.exe backend\manage.py migrate
   ```
3. Start Django (serves both API and frontend on the same origin):
   ```powershell
   backend\.venv\Scripts\python.exe backend\manage.py runserver 127.0.0.1:8000
   ```
4. Open `http://127.0.0.1:8000/` and go to **SIGN IN**.

## Production Domain Configuration
- Set `DJANGO_DEBUG=False` and `DJANGO_ALLOWED_HOSTS=api.your-domain.com,your-domain.com`.
- Set `CORS_ALLOWED_ORIGINS=https://your-domain.com` and `CSRF_TRUSTED_ORIGINS=https://your-domain.com`.
- Add `https://your-domain.com` to Google Cloud Console **Authorized JavaScript origins**.
- If frontend and API are on different subdomains (e.g., `app.domain.com` and `api.domain.com`), set `JWT_REFRESH_COOKIE_SAMESITE=None` over HTTPS so the `HttpOnly` cookie can be sent cross-site with `credentials: 'include'`.
