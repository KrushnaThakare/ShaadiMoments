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

## Optional (feature-gated)

See `.env.example` for Razorpay, AI, storage, and email.

## Setup checklist

```bash
npm install
cp .env.example .env && cp .env.example .env.local
docker compose up -d   # if using Docker Postgres
npx prisma migrate dev
npm run dev
```