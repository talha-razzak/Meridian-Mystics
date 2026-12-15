# Meridian Mystics API Documentation

All endpoints are served under `/api/` and return JSON. Authenticated endpoints require:

```http
Authorization: Bearer <ACCESS_TOKEN>
```

---

## Endpoints Summary

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/auth/config/` | Public | Public Google Client ID status & sets CSRF cookie |
| `GET` | `/api/auth/csrf/` | Public | Returns/sets CSRF cookie |
| `POST` | `/api/auth/google/` | Public (Throttled `15/min`) | Verify Google ID token, upsert MySQL user, issue JWT + HttpOnly refresh cookie |
| `POST` | `/api/auth/token/refresh/` | Public (Throttled `30/min`, CSRF if cookie) | Rotate refresh token and issue new access JWT |
| `POST` | `/api/auth/token/verify/` | Public (Throttled `30/min`) | Verify an application JWT |
| `POST` | `/api/auth/logout/` | Authenticated (CSRF if cookie) | Blacklist refresh token and clear cookie |
| `GET` | `/api/auth/me/` | Authenticated | Return authenticated user profile |
| `PATCH` | `/api/auth/me/` | Authenticated | Update safe profile fields (`full_name`, `signature_mood`) |
| `GET` | `/api/health/` | Public | Application liveness check |
| `GET` | `/api/health/database/` | Authenticated | MySQL database connectivity status |

---

## Endpoint Details

### `POST /api/auth/google/`
**Request:**
```json
{
  "id_token": "<GOOGLE_IDENTITY_SERVICES_ID_TOKEN>"
}
```
**200 OK Response** *(also sets `HttpOnly` cookie `mm_refresh_token`)*:
```json
{
  "access": "<JWT_ACCESS_TOKEN>",
  "token_type": "Bearer",
  "expires_in": 900,
  "created": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "google_sub": "109876543210987654321",
    "full_name": "Aria Kapoor",
    "given_name": "Aria",
    "family_name": "Kapoor",
    "avatar_url": "https://lh3.googleusercontent.com/...",
    "locale": "en",
    "email_verified": true,
    "signature_mood": "Warm & Amber",
    "auth_provider": "google",
    "date_joined": "2026-12-15T05:00:00Z",
    "last_login": "2026-12-15T05:00:00Z"
  }
}
```
**Errors:** `400` missing token, `401` invalid/expired/unverified token, `409` duplicate/unlinked email conflict, `429` rate limit, `503` `GOOGLE_CLIENT_ID` not configured.

---

### `POST /api/auth/token/refresh/`
Reads the `HttpOnly` `mm_refresh_token` cookie (requiring `X-CSRFToken`) or `{ "refresh": "..." }` body for non-browser clients. Rotates the refresh token and blacklists the previous one.
**200 OK:**
```json
{
  "access": "<NEW_JWT_ACCESS_TOKEN>",
  "token_type": "Bearer",
  "expires_in": 900
}
```
**Errors:** `401` missing/expired/blacklisted refresh token, `403` CSRF validation failed.

---

### `POST /api/auth/token/verify/`
**Request:** `{ "token": "<JWT>" }` (or `Authorization: Bearer <JWT>`).  
**200 OK:** `{ "valid": true, "user_id": 1, "token_type": "access" }`  
**401 Unauthorized:** `{ "valid": false, "detail": "Token is invalid or expired." }`

---

### `POST /api/auth/logout/`
Requires `Authorization: Bearer <ACCESS_TOKEN>`. Blacklists the refresh token from `mm_refresh_token` cookie (or body `refresh`) and clears the cookie.  
**200 OK:** `{ "detail": "Successfully logged out." }`

---

### `GET /api/auth/me/` & `PATCH /api/auth/me/`
Requires `Authorization: Bearer <ACCESS_TOKEN>`.  
`PATCH` accepts only `full_name` and `signature_mood` (`Warm & Amber`, `Floral`, `Fresh`, `Woody & Oud`). Protected fields (`email`, `google_sub`, `is_staff`, `is_superuser`) are ignored/immutable.

---

### `GET /api/health/` & `GET /api/health/database/`
- `/api/health/` → `200`: `{ "status": "ok", "service": "meridian-mystics-api" }`
- `/api/health/database/` (Authenticated) → `200`: `{ "status": "ok", "database": "connected", "vendor": "mysql" }`, or `503`: `{ "status": "error", "database": "unavailable" }` (never exposes DB credentials or stack traces).
