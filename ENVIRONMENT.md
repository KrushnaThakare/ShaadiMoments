# Environment — Shaadi Moments

Copy `.env.example` to `.env.local` and set values.

## Required for local development

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_APP_URL` | Canonical site URL (e.g. `http://localhost:3000`) |
| `AUTH_SECRET` | Auth.js session encryption (Phase 2) |

## Optional (feature-gated)

| Variable | Feature |
|----------|---------|
| `RAZORPAY_*` | Payments |
| `OPENAI_API_KEY` / `AI_PROVIDER` | AI Concierge |
| `S3_*` | Media uploads |
| `SMTP_*` / `EMAIL_*` | Transactional email |

## Setup

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```