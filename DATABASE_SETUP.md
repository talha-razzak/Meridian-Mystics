# MySQL Database Setup Guide

## 1. Create the MySQL Database
Connect to your local or cloud MySQL 8+ server and create a UTF-8 (`utf8mb4`) database and dedicated user:

```sql
CREATE DATABASE meridian_mystics
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'meridian_user'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD_HERE';
GRANT ALL PRIVILEGES ON meridian_mystics.* TO 'meridian_user'@'localhost';
FLUSH PRIVILEGES;
```

## 2. Configure `.env`
Set your MySQL settings in the root `.env` file:

```dotenv
DB_ENGINE=django.db.backends.mysql
DB_NAME=meridian_mystics
DB_USER=meridian_user
DB_PASSWORD=STRONG_PASSWORD_HERE
DB_HOST=localhost
DB_PORT=3306
```

- `CONN_MAX_AGE = 60` and `CONN_HEALTH_CHECKS = True` are configured in `backend/config/settings.py`.
- Strict SQL mode (`STRICT_TRANS_TABLES`) and `utf8mb4` are enabled automatically for MySQL.

## 3. Schema Mapping (`accounts.User` → `mm_users`)
| Column | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT AUTO_INCREMENT` | Primary Key | Internal user ID |
| `email` | `VARCHAR(254)` | `UNIQUE`, Not Null | User email (normalized lowercase) |
| `google_sub` | `VARCHAR(255)` | `UNIQUE`, Nullable, Indexed | Immutable Google subject identifier |
| `full_name` | `VARCHAR(255)` | Not Null (blank allowed) | Display name |
| `given_name` | `VARCHAR(150)` | Not Null (blank allowed) | First name |
| `family_name` | `VARCHAR(150)` | Not Null (blank allowed) | Last name |
| `avatar_url` | `VARCHAR(500)` | Not Null (blank allowed) | Google profile picture URL |
| `locale` | `VARCHAR(32)` | Not Null (blank allowed) | User locale |
| `email_verified` | `TINYINT(1)` | Default `0` | Google email verification status |
| `signature_mood` | `VARCHAR(64)` | Default `'Warm & Amber'` | User fragrance mood preference |
| `auth_provider` | `VARCHAR(32)` | Default `'google'` | Identity provider (`google` / `local`) |
| `password` | `VARCHAR(128)` | Not Null (unusable for OAuth) | Django `AbstractBaseUser` field |
| `is_active`, `is_staff`, `is_superuser` | `TINYINT(1)` | Standard flags | Account permissions |
| `last_login`, `date_joined`, `updated_at` | `DATETIME(6)` | Timestamps | Session & audit timestamps |

Additional Django tables created by migrations:
- `token_blacklist_outstandingtoken` & `token_blacklist_blacklistedtoken` (Simple JWT refresh rotation & logout revocation)
- `django_migrations`, `django_content_type`, `django_session`, `auth_permission`, `auth_group`

## 4. Run Migrations & Verify Connectivity
```powershell
backend\.venv\Scripts\python.exe backend\manage.py migrate
```
Once signed in, verify live MySQL connectivity via `GET /api/health/database/` with `Authorization: Bearer <ACCESS_TOKEN>`.
