# Phase 3 — Invitation engine, editor, autosave, publish

## Implemented

- **PATCH** `/api/invitations/[id]` — couple, family, wedding, design, opening, settings, title
- **Autosave** — 1.5s debounce in editor; manual save; unsaved `beforeunload` warning
- **Editor panels** — Couple, Family, Events, Design (palettes + fonts), Opening, RSVP toggle
- **Events** — REST under `/api/invitations/[id]/events` (persisted in `InvitationEvent`)
- **Publish / unpublish** — `POST .../publish`, `POST .../unpublish`
- **Public invite** — `/invite/[slug]` loads **published** invitation from database
- **Template renderer** — `InvitationRenderer` uses structured JSON + events list

## Manual test flow

1. Create invitation → Edit
2. Change couple names → wait for “All changes saved”
3. Add Mehendi / Reception events → preview updates
4. Apply a color palette
5. Publish → open `/invite/{slug}`
6. Log out, log in → data still present

## Next: Phase 4

RSVP form on public page, media uploads, opening animation UI, privacy controls, QR share.