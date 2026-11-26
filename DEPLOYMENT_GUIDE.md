# Production & Local Dual-Setup Guide (Railway + Vercel)

This guide explains how your School Management System runs simultaneously in **Local Development** (localhost) and **Live Production** (Railway + Vercel), allowing your client to test features live while you continue coding locally.

---

## 0. Release checklist: Pakistan launch (Nov 2026)

What changed for deployment in this release, in order. Sections 1–5 below still describe the general setup.

**Backend (Laravel)**
1. Pull the code, then `composer install --no-dev --optimize-autoloader`.
2. Add these to the server's `.env` (see `backend/.env.example`):
   - `SUPER_ADMIN_PASSWORD`: a strong password. `db:seed` now refuses to run in production without one.
   - `DEFAULT_COUNTRY=PK` and `COMPANY_CURRENCY=PKR`.
   - `CORS_ALLOWED_ORIGINS`: must include the website's real domain.
3. Run `php artisan migrate --force`. It adds two things:
   - `schools.country_code`: existing schools are filled in as Pakistan automatically.
   - `parent_messages`: the log behind the new Parent Alerts page.
4. If you cache config (`php artisan config:cache`), run it again after editing `.env`.
5. **New, empty database only:**
   - Run `php artisan db:seed --force` to create the super admin.
   - Run `php artisan db:seed --class=DemoDataSeeder --force` to create the demo school for sales pitches: Greenwood, Lahore, with `admin@greenwood.com` / `password123`.
6. **Database that already has the old demo school:** running `DemoDataSeeder` again renames the demo pupils to Pakistani names and removes their old logins.
7. **Never run `migrate:fresh` on a database that has real schools.** It deletes everything.

**Website (Next.js on Vercel, project root `frontend`)**
1. Set these environment variables, then redeploy:
   - `NEXT_PUBLIC_API_URL`: the backend URL, ending in `/api`.
   - `NEXT_PUBLIC_MARKET=PK`
   - `NEXT_PUBLIC_SALES_PHONE_PK`: the sales WhatsApp number.
   - `NEXT_PUBLIC_SHOW_DEMO_LOGINS=false`
2. Previous builds failed to compile (a `dynamic(..., { ssr: false })` in a server component). That's fixed, so this is the first deploy in a while that includes the recent changes.
3. The `video/` folder is the ad video project. It is not part of the website; deployments can ignore it.

**Hosting note**
- Hostinger Premium (shared hosting) can run the Laravel backend. Point the domain's document root at `backend/public`.
- It does not run Node.js apps, so keep the website on Vercel, or use Hostinger Business/Cloud.

**Smoke test after deploying**
1. Log in as the super admin.
2. Log in as `admin@greenwood.com`. Open **Parent Alerts**: the overdue list loads, and the green WhatsApp button opens WhatsApp with the message filled in. Don't press send, because the demo phone numbers are made up.
3. On `/login`, check that no passwords are shown.

---

## 1. How the Dual Setup Works

```
┌─────────────────────────────────┐       ┌─────────────────────────────────┐
│     LOCAL DEVELOPMENT (You)     │       │   LIVE PRODUCTION (Clients)     │
│                                 │       │                                 │
│  Frontend: http://localhost:3000│       │  Frontend: https://...vercel.app│
│  Backend:  http://localhost:8000│       │  Backend:  https://...railway.app│
│  Database: Local MySQL (XAMPP)  │       │  Database: Railway MySQL Plugin │
│  Env file: .env & .env.local    │       │  Env file: Dashboard Variables  │
└─────────────────────────────────┘       └─────────────────────────────────┘
                                ▲           ▲
                                │   Git     │
                                └─── Push ──┘
```

* **No Conflict:** Both `backend/.env` and `frontend/.env.local` are in `.gitignore`. When you run `git push`, your local passwords, localhost URLs, and database credentials are **never pushed to GitHub**.
* **Railway & Vercel** read their configurations directly from their online dashboard settings, independent of your machine.

---

## 2. Frontend Configuration (Vercel)

### On Your Local Machine:
File: [frontend/.env.local](file:///c:/Users/HP/Documents/GitHub/School-managment-system/frontend/.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```
*(Leave this as is. It connects your local Next.js to your local Laravel server).*

### On Vercel (Production):
1. Go to [vercel.com](https://vercel.com) $\rightarrow$ Your Project $\rightarrow$ **Settings** $\rightarrow$ **Environment Variables**.
2. Add the following variable:
   * **Key:** `NEXT_PUBLIC_API_URL`
   * **Value:** `https://<YOUR-RAILWAY-APP-NAME>.up.railway.app/api`
   * **Environments:** Check **Production**, **Preview**, and **Development**.
3. Click **Save** and trigger a **Redeploy** (Deployments $\rightarrow$ Redeploy).

---

## 3. Backend Configuration (Railway)

### On Your Local Machine:
File: [backend/.env](file:///c:/Users/HP/Documents/GitHub/School-managment-system/backend/.env)
```env
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=skoolms
DB_USERNAME=root
DB_PASSWORD=
CORS_ALLOWED_ORIGINS="http://localhost:3000,http://127.0.0.1:3000"
GEMINI_MODEL=gemini-3.8-flash
GEMINI_API_KEY=""
```

### On Railway (Production):
1. Go to [railway.app](https://railway.app) $\rightarrow$ Your Project $\rightarrow$ Backend Service $\rightarrow$ **Variables**.
2. Add/Verify the following variables:

| Variable | Recommended Production Value | Notes |
| :--- | :--- | :--- |
| `APP_NAME` | `Skoolms` | Platform name |
| `APP_ENV` | `production` | Enables production mode |
| `APP_KEY` | *(Same base64 key as local or generate with `php artisan key:generate`)* | Laravel encryption key |
| `APP_DEBUG` | `false` | Turn false for client security |
| `APP_URL` | `https://${{RAILWAY_PUBLIC_DOMAIN}}` | Your Railway public URL |
| `DB_CONNECTION` | `mysql` | MySQL |
| `DB_HOST` | `${{MYSQL.MYSQLHOST}}` *(or Railway MySQL host)* | Provided by Railway MySQL service |
| `DB_PORT` | `${{MYSQL.MYSQLPORT}}` *(or 3306)* | Railway MySQL port |
| `DB_DATABASE` | `${{MYSQL.MYSQLDATABASE}}` | Railway database name |
| `DB_USERNAME` | `${{MYSQL.MYSQLUSER}}` | Railway database user |
| `DB_PASSWORD` | `${{MYSQL.MYSQLPASSWORD}}` | Railway database password |
| `CORS_ALLOWED_ORIGINS` | `https://your-app.vercel.app,http://localhost:3000` | Replace with your exact Vercel URL |
| `GEMINI_MODEL` | `gemini-3.8-flash` | Free, fast, active Google model |
| `GEMINI_API_KEY` | `` | Gemini API key |

> **Note on CORS:** [backend/config/cors.php](file:///c:/Users/HP/Documents/GitHub/School-managment-system/backend/config/cors.php) has been configured with pattern matching for `#^https?://.*\.vercel\.app.*$#`. This means any Vercel URL (including preview branches) will automatically be accepted without throwing CORS errors!

---

## 4. Database Migration & Clean Seeding in Production (Railway)

When deploying to Railway for the first time or setting up a clean database:
1. In Railway, click on your Laravel service $\rightarrow$ Open the **Railway CLI** or **Web Terminal**.
2. Run:
   ```bash
   php artisan migrate --force
   php artisan db:seed --force
   ```
> **What this does:**
> * `php artisan migrate --force` creates all tables (including schools, contracts, attendance, fees, etc.).
> * `php artisan db:seed --force` creates **ONLY the Super Admin account** (email and password from `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD` in `.env`).
> * No demo schools, dummy students, or mock contracts are created. You can immediately log into the Super Admin panel and start creating your real schools and contracts.
> *(Note: If you ever want the full demo dataset for testing, run `php artisan db:seed --class=DemoDataSeeder --force`).*

---

## 5. Development Workflow

1. **Coding locally:**
   * Run local backend: `php artisan serve` in `backend/`
   * Run local frontend: `npm run dev` in `frontend/`
   * Your local browser points to `http://localhost:3000` and saves data to your local MySQL.
2. **Pushing to Live:**
   * Run:
     ```bash
     git add .
     git commit -m "Update features"
     git push origin main
     ```
   * Vercel will automatically build the new frontend.
   * Railway will automatically deploy the new backend.
   * Your client can immediately test the live site at `https://your-app.vercel.app`.
