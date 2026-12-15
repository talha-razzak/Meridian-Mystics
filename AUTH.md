# AUTH.md — Google Authentication Credentials Setup Guide

This guide walks you step by step through obtaining your Google OAuth Client ID and configuring `.env` so Google Sign-In works in **Meridian Mystics**.

> **How authentication works in this project:**  
> Meridian Mystics uses **Google Identity Services (GIS)** in the browser (`https://accounts.google.com/gsi/client`) to obtain a signed **Google ID Token** (`credential`). The frontend sends that ID token to `POST /api/auth/google/`, where Django verifies it directly with Google's public keys, stores your permitted profile in MySQL (`mm_users`), and issues application JWT tokens (short-lived in-memory `access` token + `HttpOnly` `mm_refresh_token` cookie).  
> Because this project uses the **GIS ID Token popup/One-Tap flow** (and not a server-side OAuth authorization code redirect callback), **Authorized JavaScript Origins** are mandatory, while `GOOGLE_CLIENT_SECRET` and redirect URIs are optional unless you later add a server-side authorization-code flow.

---

## A. Google Cloud Console Setup

1. Open [https://console.cloud.google.com/](https://console.cloud.google.com/).
2. Sign in with your Google account.
3. At the top bar, click the project selector dropdown and click **New Project** (or select an existing project). Name it (for example, `Meridian Mystics Auth`) and click **Create**.
4. In the left navigation menu, search for or open **Google Auth Platform** (or **APIs & Services → OAuth consent screen**). Official docs: [Google Auth Platform Overview](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid).
5. **Configure Branding / OAuth Consent Screen:**
   - Click **Get Started** / **Branding**.
   - Enter **App name** (e.g., `Meridian Mystics`).
   - Choose your **User support email** and **Developer contact email**.
   - Click **Save**.
6. **Configure Audience & Test Users:**
   - Under **Audience**, select **External** (so any Google user can sign in once published).
   - While the app status is **Testing**, click **Add Users** under **Test users** and add every Google email address you want to test with on localhost.
7. Navigate to **Clients** (under **Google Auth Platform → Clients**, or **APIs & Services → Credentials**).
8. Click **Create Client** (or **+ Create Credentials → OAuth client ID**).
9. For **Application type**, select **Web application**, and give it a name (e.g., `Meridian Mystics Web`).
10. **Configure Authorized JavaScript origins** (add every local and production origin where the frontend is served):
    - Local Django server origin: `http://localhost:8000`
    - Local Django IP origin: `http://127.0.0.1:8000`
    - (Optional if using a separate static dev server on port 4173 or Vite on 5173): `http://localhost:4173`, `http://127.0.0.1:4173`, `http://localhost:5173`
11. **Authorized redirect URIs** (optional for GIS ID token flow, required only if you later enable a server-side OAuth callback):
    - Leave blank for the current GIS ID token flow, or add your frontend origin if prompted.
12. Click **Create**, then copy the generated **Client ID** (it ends in `.apps.googleusercontent.com`).

---

## B. Credentials Required

| Credential | Purpose | Where to obtain | Mandatory? |
| :--- | :--- | :--- | :--- |
| `GOOGLE_CLIENT_ID` | Identifies your web app to Google Identity Services & validates the `aud` claim on the backend | Google Cloud Console → Google Auth Platform → Clients | **Mandatory** |
| `GOOGLE_CLIENT_SECRET` | Server-side OAuth secret (only needed if switching to an authorization-code flow) | Google Cloud Console → Google Auth Platform → Clients | Optional for current GIS ID token flow |
| `DJANGO_SECRET_KEY` | Signs Django sessions, CSRF tokens, and application JWTs | Generate securely locally (e.g., `python -c "import secrets; print(secrets.token_urlsafe(50))"`) | **Mandatory** |
| `DB_NAME` | MySQL database/schema name | Your local MySQL or managed MySQL provider | **Mandatory** |
| `DB_USER` | MySQL username | Your local MySQL or managed MySQL provider | **Mandatory** |
| `DB_PASSWORD` | MySQL password | Your local MySQL or managed MySQL provider | **Mandatory** |
| `DB_HOST` | MySQL host (`localhost` or remote endpoint) | Your local MySQL or managed MySQL provider | **Mandatory** |
| `DB_PORT` | MySQL port (`3306` by default) | Your local MySQL or managed MySQL provider | **Mandatory** |

---

## C. Google OAuth Configuration

- **Authorized JavaScript Origins:** The exact `scheme://host:port` where the browser loads the web page hosting the Google Sign-In button (no trailing slash, no path).
- **Authorized Redirect URIs:** Only used by OAuth 2.0 server-side redirect flows where Google redirects the browser back to a backend callback URL with `?code=...`. This project uses the GIS ID Token callback (`POST /api/auth/google/`), so JavaScript origins are what Google enforces.
- **Localhost vs Production examples** (replace with your actual URLs):
  - Development frontend (served by Django): `http://127.0.0.1:8000` and `http://localhost:8000`
  - Development frontend (if using standalone dev server): `http://localhost:5173` or `http://127.0.0.1:4173`
  - Development backend: `http://localhost:8000`
  - Production frontend: `https://your-domain.com`
  - Production backend: `https://api.your-domain.com`
- **Resolving `origin_mismatch` / `redirect_uri_mismatch`:**
  - Make sure the URL bar in your browser (`localhost` vs `127.0.0.1`, port number, `http` vs `https`) matches one of the **Authorized JavaScript origins** in Google Cloud Console character-for-character (no trailing `/`).
  - Note that `localhost` and `127.0.0.1` are treated as **two separate origins** by Google — add both during local development.

---

## D. Configure the `.env` File

1. Open `.env` in the project root directory:  
   `c:\Users\win\Downloads\animated\meridian-mystics-reference-redesign\.env`
2. Replace every `CHANGE_ME` placeholder with your real values (never wrap values in extra quotes or add spaces around `=`):

```dotenv
# Django
DJANGO_SECRET_KEY=replace-with-a-long-random-secret-string
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

# MySQL
DB_ENGINE=django.db.backends.mysql
DB_NAME=meridian_mystics
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306

# Google OAuth 2.0 (Google Identity Services)
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=CHANGE_ME_IF_REQUIRED_BY_FLOW

# JWT
JWT_ACCESS_TOKEN_LIFETIME_MINUTES=15
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7
JWT_REFRESH_COOKIE_NAME=mm_refresh_token
JWT_REFRESH_COOKIE_SAMESITE=Lax

# CORS & CSRF
CORS_ALLOWED_ORIGINS=http://127.0.0.1:8000,http://localhost:8000,http://127.0.0.1:4173,http://localhost:4173,http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://127.0.0.1:8000,http://localhost:8000,http://127.0.0.1:4173,http://localhost:4173,http://localhost:5173

# Frontend
FRONTEND_URL=http://127.0.0.1:8000
```

3. **Keep `.env` out of GitHub:** `.env` is already listed in `.gitignore`. Never commit `.env` or paste real credentials into `script.js`, `index.html`, or documentation.
4. **Separate environments:** Keep local values in `.env` on your machine and set production environment variables directly in your hosting provider's secret manager (with `DJANGO_DEBUG=False` and `https://` origins).
5. **Restart Django:** Always stop and restart `python manage.py runserver` after editing `.env` so Django reloads the updated variables.

---

## E. Google Login Activation Checklist

- [ ] Google Cloud project created.
- [ ] Google Auth Platform configured.
- [ ] OAuth consent screen configured.
- [ ] Test users added if required (when app is in Testing mode).
- [ ] OAuth Client ID generated (Web application).
- [ ] Authorized JavaScript origins configured (`http://localhost:8000`, `http://127.0.0.1:8000`, and production domain).
- [ ] Redirect URIs configured if required by any future code flow.
- [ ] `GOOGLE_CLIENT_ID` added to `.env`.
- [ ] `GOOGLE_CLIENT_SECRET` added if required.
- [ ] MySQL credentials configured in `.env`.
- [ ] Django database connectivity verified (`python backend/manage.py migrate` and `GET /api/health/database/`).
- [ ] Google Login tested on localhost (`http://127.0.0.1:8000/`).
- [ ] Google Login tested on production domain.
- [ ] Application JWT authentication verified (`/api/auth/me/`, `/api/auth/token/refresh/`, `/api/auth/logout/`).

---

## F. Troubleshooting

| Symptom / Error | Cause | Fix |
| :--- | :--- | :--- |
| **Error 400: `redirect_uri_mismatch` / `origin_mismatch`** | Current browser origin (`http://localhost:8000` vs `http://127.0.0.1:8000`) is missing from Authorized JavaScript origins | Add the exact browser origin (no trailing slash) in Google Cloud Console → Clients → Authorized JavaScript origins and wait 1–5 minutes |
| **Error 403: `access_denied`** | User cancelled consent, or app is in Testing mode and user is not listed | Add the Google account under **Audience → Test users**, or publish the app |
| **Invalid Google Client ID (`503` from backend)** | `GOOGLE_CLIENT_ID` in `.env` is empty or still `CHANGE_ME` | Paste your real Client ID into `.env` and restart Django |
| **OAuth consent screen not configured** | Branding/Audience step incomplete in Google Auth Platform | Complete App name, support email, and Audience in Google Cloud Console |
| **App in testing mode / user not test user** | External app has not been published yet | Add the email under **Test users** in Google Auth Platform |
| **Invalid or expired Google ID token (`401`)** | System clock skew, stale token, or wrong `GOOGLE_CLIENT_ID` | Ensure machine clock is synced and `.env` `GOOGLE_CLIENT_ID` matches the frontend button |
| **CORS errors in browser console** | Frontend port/domain not listed in `CORS_ALLOWED_ORIGINS` | Add the exact frontend origin to `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` in `.env` |
| **Django MySQL connection error (`1045` / `2002`)** | Wrong `DB_USER`/`DB_PASSWORD`, missing database, or MySQL service stopped | Start MySQL, create the database (`CREATE DATABASE meridian_mystics CHARACTER SET utf8mb4;`), and verify `.env` credentials |
| **JWT authentication failure (`401`)** | Access token expired or refresh cookie blocked on cross-site HTTP | Call `POST /api/auth/token/refresh/` with `credentials: 'include'` (or serve frontend and API on the same origin `http://127.0.0.1:8000/`) |

---

## Credentials I Need to Configure Manually

Before starting the live application with real Google Sign-In and MySQL, update these variables in `.env`:

1. **`GOOGLE_CLIENT_ID`** *(Mandatory)* — Obtain from Google Cloud Console → Google Auth Platform → Clients (Web application).
2. **`DJANGO_SECRET_KEY`** *(Mandatory)* — Generate locally with `python -c "import secrets; print(secrets.token_urlsafe(50))"`.
3. **`DB_NAME`** *(Mandatory)* — Name of your MySQL database (e.g., `meridian_mystics`).
4. **`DB_USER`** *(Mandatory)* — Your MySQL username.
5. **`DB_PASSWORD`** *(Mandatory)* — Your MySQL user password.
6. **`DB_HOST`** *(Mandatory)* — `localhost` (for local MySQL) or your managed MySQL hostname.
7. **`DB_PORT`** *(Mandatory)* — `3306` (or your MySQL server port).
8. **`GOOGLE_CLIENT_SECRET`** *(Optional for current GIS ID token flow)* — Leave as placeholder unless you add an OAuth authorization-code exchange flow later.

Official Google documentation references:
- [Google Identity Services for Web — Overview](https://developers.google.com/identity/gsi/web/guides/overview)
- [Verify the Google ID Token on your Server Side](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)
