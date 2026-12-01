# Phase 5 — RSVP & guest management

## Delivered

- **RSVP dashboard** (`/dashboard/rsvp`) — per-invitation responses, filters, stats, delete, CSV export
- **Guest list** (`/dashboard/guests`) — CRUD for `GuestListEntry`, CSV export
- **Editor RSVP panel** — require email, optional phone/meal/dietary, max guests, deadline, intro and confirmation copy
- **Public RSVP** — respects host settings; closed after deadline or when disabled

## APIs

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/invitations/[id]/rsvps` | GET | List responses + stats |
| `/api/invitations/[id]/rsvps/export` | GET | Download CSV |
| `/api/invitations/[id]/rsvps/[rsvpId]` | DELETE | Remove response |
| `/api/invitations/[id]/guests` | GET, POST | List / add guest |
| `/api/invitations/[id]/guests/[guestId]` | PATCH, DELETE | Update / remove guest |
| `/api/invitations/[id]/guests/export` | GET | Guest list CSV |

## Manual test checklist

1. Editor → **RSVP** — enable options, set deadline; publish invite
2. Submit RSVP on public page — appears in dashboard with correct fields
3. Export CSV from RSVP dashboard — opens in spreadsheet
4. Add guests on **Guest list** — export CSV
5. After deadline — public form shows “RSVP is closed”

## Next (Phase 6+)

Per-event RSVP (`RsvpEventResponse`), email notifications, orders/payments integration.