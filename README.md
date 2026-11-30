<<<<<<< HEAD
# ShaadiMoments
=======
# Shaadi Moments

**Your Wedding. Your Story. Your Moments.**

Premium digital wedding invitation SaaS — templates, no-code editor, RSVPs, AI Concierge, and assisted custom design for Indian and international celebrations.

## Status

| Phase | Scope | Status |
|-------|--------|--------|
| 0 | Audit + architecture | Done — see `docs/AUDIT.md` |
| 1 | Brand + public website | In progress on feature branch |
| 2 | Auth + dashboard | Scaffolded |
| 3 | Editor + template engine | Shell + renderer stub |
| 4–9 | Per master prompt | Planned |

## Quick start

```bash
npm install
cp .env.example .env.local
# Set DATABASE_URL and NEXT_PUBLIC_APP_URL
npx prisma generate
npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATABASE.md](./DATABASE.md)
- [ENVIRONMENT.md](./ENVIRONMENT.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [TESTING.md](./TESTING.md)
- [AI_INTEGRATION.md](./AI_INTEGRATION.md)
- [PAYMENT_INTEGRATION.md](./PAYMENT_INTEGRATION.md)
- [docs/AUDIT.md](./docs/AUDIT.md)

## License

Proprietary — Shaadi Moments.
>>>>>>> 4389e7a (feat: Phase 0 audit and Phase 1 Shaadi Moments foundation)
