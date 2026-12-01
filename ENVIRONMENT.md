# Environment — Shaadi Moments

## Two env files locally

| File | Used by |
|------|---------|
| **`.env`** | Prisma CLI (`migrate`, `studio`) — **must** contain `DATABASE_URL` |
| **`.env.local`** | Next.js (`npm run dev`) — include `DATABASE_URL` and `NEXT_PUBLIC_APP_URL` |

Copy from `.env.example` and fill in real values. **Do not leave `NEXT_PUBLIC_APP_URL` blank** (use `http://localhost:3000` or `http://localhost:3001` if port 3000 is busy).

```bash
cp .env.example .env
cp .env.example .env.local
```

Do not paste comment lines (starting with `#`) into the terminal when following README commands.

## PostgreSQL options

**A. Docker (recommended)**

```bash
docker compose up -d
```

Use the `DATABASE_URL` from `.env.example` as-is.

**B. Local Postgres / cloud** — point `DATABASE_URL` at your instance.

## Migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

You can run **`npm run dev` without migrations** to browse the marketing site; custom-design form and dashboard persistence need a database.

## Required variables (local)

| Variable | Example |
|----------|---------|
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/shaadimoments?schema=public` |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` |
| `AUTH_SECRET` | Session signing — `openssl rand -base64 32` (required on Render for login) |

## Optional (feature-gated)

See `.env.example` for Razorpay, AI, storage, and email.

## Image storage (production)

On Render, use **Cloudinary** so gallery uploads survive redeploys. See [docs/STORAGE.md](./docs/STORAGE.md).

| Variable | Required when |
|----------|----------------|
| `STORAGE_PROVIDER` | Set to `cloudinary` on Render |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary dashboard |
| `CLOUDINARY_FOLDER` | Optional; default `shaadi-moments/invites` |

## Setup checklist

```bash
npm install
cp .env.example .env && cp .env.example .env.local
docker compose up -d   # if using Docker Postgres
npx prisma migrate dev
npm run dev
```

## Dependency security (important)

This project targets **Next.js 15.5.x** and **Prisma 6.19.x**. They are pinned in `package.json` (and `overrides`).

**Do not run `npm audit fix --force`.** npm will jump to Next 16 and Prisma 7 and break the app and CLI.

If you already ran it, restore from git and reinstall:

```bash
git checkout main -- package.json package-lock.json
rm -rf node_modules .next
npm install
npx prisma generate
```

`npm audit` may still report issues in transitive dev dependencies (e.g. `effect` via newer Prisma tooling). That is acceptable for local dev until we upgrade stacks on purpose. Use `npm audit` without `--force` to review only.