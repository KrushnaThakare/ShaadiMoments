# Shaadi Moments

**Your Wedding. Your Story. Your Moments.**

Premium digital wedding invitation SaaS — templates, no-code editor, RSVPs, AI Concierge, and assisted custom design for Indian and international celebrations.

## Status

| Phase | Scope | Status |
|-------|--------|--------|
| 0 | Audit + architecture | Done — see `docs/AUDIT.md` |
| 1 | Brand + public website | In progress on feature branch |
| 2 | Auth + dashboard | Scaffolded |
| 3 | Editor + template engine | Autosave, publish, events (see `docs/PHASE3.md`) |
| 4 | Public experience | Media, sharing, privacy, guest RSVP (see `docs/PHASE4.md`) |
| 5 | RSVP & guests | Dashboard, CSV export, RSVP settings (see `docs/PHASE5.md`) |
| 7 | Canvas editor | Drag text/images, custom background (see `docs/PHASE7.md`) |
| 4–9 | Per master prompt | Planned |

## Quick start

```bash
npm install
cp .env.example .env
cp .env.example .env.local
# Edit both files: set DATABASE_URL and NEXT_PUBLIC_APP_URL (see .env.example)
docker compose up -d    # optional: local Postgres
npx prisma migrate dev
npm run dev
```

Prisma reads **`.env`**; Next.js loads **`.env.local`**. Keep `DATABASE_URL` and `NEXT_PUBLIC_APP_URL` in sync. If Next.js uses port **3001**, set `NEXT_PUBLIC_APP_URL=http://localhost:3001`.

**Do not use `npm audit fix --force`** — it upgrades Next/Prisma to incompatible versions. See `ENVIRONMENT.md` if you already ran it.

Open [http://localhost:3000](http://localhost:3000).

## Deploy (Netlify / Render)

- **Render (app + Postgres):** use [`render.yaml`](./render.yaml) → Render Dashboard → New Blueprint.
- **Netlify:** use [`netlify.toml`](./netlify.toml) + set `DATABASE_URL` (Neon/Supabase/your old Postgres).
- Details: [DEPLOYMENT.md](./DEPLOYMENT.md)

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATABASE.md](./DATABASE.md)
- [ENVIRONMENT.md](./ENVIRONMENT.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [TESTING.md](./TESTING.md)
- [AI_INTEGRATION.md](./AI_INTEGRATION.md)
- [PAYMENT_INTEGRATION.md](./PAYMENT_INTEGRATION.md)
- [docs/AUDIT.md](./docs/AUDIT.md)
- [docs/STORAGE.md](./docs/STORAGE.md) — Cloudinary for invitation photos

## License

Proprietary — Shaadi Moments.