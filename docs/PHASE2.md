# Phase 2 — Auth & customer dashboard

## Implemented

- **Registration** — `POST /api/auth/register` (bcrypt password, `CustomerProfile`)
- **Login / logout** — Auth.js v5 credentials provider, JWT sessions
- **Protected routes** — `/dashboard/*` via middleware + layout guard
- **Account settings** — `GET/PATCH /api/account/profile`
- **Invitations** — `GET/POST /api/invitations`, `GET/DELETE /api/invitations/[id]` (owner-only)
- **Dashboard** — live stats, invitation list with delete confirm, create flow → editor route
- **Forgot password** — UI + API placeholder until email (Phase 8)

## Required environment

```env
AUTH_SECRET=<openssl rand -base64 32>
AUTH_TRUST_HOST=true
DATABASE_URL=...
```

On **Render**, add `AUTH_SECRET` in the web service Environment after deploy.

## Next: Phase 3

Editor autosave, PATCH invitation payload, publish workflow, template engine expansion.