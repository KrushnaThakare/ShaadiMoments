# Deployment

## Build

```bash
npm run build
npm start
```

Set `DATABASE_URL`, `NEXT_PUBLIC_APP_URL`, and `AUTH_SECRET` in the hosting environment. Run `npx prisma migrate deploy` before serving traffic.

## Suggested hosts

Vercel, Railway, Fly.io, or any Node host with PostgreSQL and object storage.

## Checklist

- [ ] PostgreSQL provisioned
- [ ] Migrations applied
- [ ] Secrets configured (no keys in client bundle)
- [ ] Razorpay webhooks pointed to production URL (Phase 8)
- [ ] Storage bucket CORS for uploads (Phase 4)