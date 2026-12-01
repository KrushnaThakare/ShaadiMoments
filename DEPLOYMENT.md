# Deployment — Shaadi Moments

This app is **Next.js 15 + PostgreSQL (Prisma)**. It needs a **Node host** and a **Postgres database**. It is not a static-only site.

## What you might have used before

| Where the app ran | Where the database usually was |
|-------------------|--------------------------------|
| **Render** (Web Service) | **Render PostgreSQL** — check [Render Dashboard](https://dashboard.render.com/) → **Databases** |
| **Netlify** (site) | **External Postgres** — check Netlify → **Site configuration → Environment variables** for `DATABASE_URL`. Hostnames often include `neon.tech`, `supabase.co`, `render.com`, or `railway.app` |

I do not have access to your old dashboards; those two checks tell you which database you already pay for / still have.

**Right now, the simplest match for “app + database in one place” is Render** (Blueprint below). Netlify works if you prefer Netlify for the frontend and connect an existing or new Neon/Supabase database.

---

## Option A — Render (recommended for this phase)

1. Push this repo to GitHub (already `KrushnaThakare/ShaadiMoments`).
2. [Render](https://dashboard.render.com/) → **New +** → **Blueprint**.
3. Connect the repo; Render reads **`render.yaml`** and creates:
   - **PostgreSQL** (`shaadimoments-db`)
   - **Web Service** (`shaadi-moments`)
4. In the web service → **Environment** → set:
   ```env
   NEXT_PUBLIC_APP_URL=https://YOUR-SERVICE-NAME.onrender.com
   ```
   (Use the exact URL Render shows after deploy.)
5. **Manual Deploy** or wait for build. Build runs `prisma migrate deploy` then `next build`.

Free tier: service may sleep when idle; first request can be slow.

---

## Option B — Netlify + existing or new Postgres

1. [Netlify](https://app.netlify.com/) → **Add new site** → Import from GitHub → this repo.
2. Build settings are in **`netlify.toml`** (Next.js plugin).
3. **Site configuration → Environment variables** (required):

   | Key | Value |
   |-----|--------|
   | `DATABASE_URL` | Your Postgres connection string (e.g. from Neon or Supabase) |
   | `NEXT_PUBLIC_APP_URL` | `https://YOUR-SITE.netlify.app` |

4. Deploy. Build runs migrations when `DATABASE_URL` is set.

If you **reuse** an old Neon/Supabase project, paste the same `DATABASE_URL` you used on the previous app (only if that project is empty or dedicated to Shaadi Moments).

---

## Option C — Local / docker (development)

See `ENVIRONMENT.md` and `docker-compose.yml`.

---

## Build commands (reference)

```bash
npm ci --include=dev   # Tailwind/PostCSS live in dependencies; dev types for lint only
npx prisma migrate deploy   # production
npm run build
npm start
```

On Render, `NODE_ENV=production` during build would omit devDependencies if you only use `npm ci`; the repo uses `npm ci --include=dev` in `render.yaml` and ships `@tailwindcss/postcss` + `tailwindcss` in **dependencies** so production builds always find PostCSS.

## Checklist

- [ ] `DATABASE_URL` set on host (Render auto-wires from Blueprint)
- [ ] `NEXT_PUBLIC_APP_URL` set to public HTTPS URL
- [ ] Migrations applied (`prisma/migrations` in repo)
- [ ] Do not use `npm audit fix --force` before deploy (see `ENVIRONMENT.md`)