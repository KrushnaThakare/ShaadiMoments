# Phase 4 — Public experience, media, sharing, privacy

## Delivered

- **Opening experience** — envelope / cinematic intro with skip support (`OpeningExperience`, wired in `PublicInvitationView`)
- **Background music** — optional URL in editor Media panel (`MusicControls` on public page)
- **Gallery** — upload JPEG/PNG/WebP/GIF (5MB) via `POST /api/invitations/[id]/media`, shown on live invite
- **Sharing** — slug edit, visibility, QR + WhatsApp via `GET /api/invitations/[id]/share`
- **Privacy** — `PUBLIC`, `UNLISTED`, `PASSWORD_PROTECTED` (HMAC cookie via `AUTH_SECRET`), `PRIVATE` returns 404 when published
- **Guest RSVP** — `POST /api/invite/[slug]/rsvp` on public invite (full host management in Phase 5)
- **Dashboard media** — `/dashboard/media` lists recent uploads

## APIs

| Route | Purpose |
|-------|---------|
| `GET/POST …/media` | List / upload invitation photos |
| `DELETE …/media/[mediaId]` | Remove photo |
| `GET …/share` | Public URL, QR data URL, WhatsApp link |
| `POST /api/invite/[slug]/unlock` | Password gate cookie |
| `POST /api/invite/[slug]/rsvp` | Public RSVP create |

`PATCH /api/invitations/[id]` now accepts `slug`, `visibility`, `accessPassword`, `clearAccessPassword`.

## Render / storage

Uploads save under `public/invites/{invitationId}/` (gitignored). **Render free tier disk is ephemeral** — images may disappear after redeploy. For production, configure `STORAGE_*` in `.env.example` and swap `saveInvitationImage` to S3 (Phase 5+).

## Manual test checklist

1. Editor → **Media** — upload 2 photos, enable music URL (optional)
2. Editor → **Share** — set slug, visibility, save; publish
3. Open `/invite/[slug]` — opening → content → gallery → RSVP submit
4. **Share** panel — QR loads; WhatsApp link opens with message
5. Set **Password protected** — incognito shows gate; RSVP requires unlock cookie
6. Dashboard → **Media** — thumbnails appear

## Dependencies

- `qrcode` — QR data URLs in share API