# Testing

## Automated

```bash
npm run lint
npm run build
```

## Manual (Phase 1 — performed this iteration)

| Test | Result |
|------|--------|
| `npm run build` | Passed (2026-11-30 on feature branch) |
| Homepage sections render | Implemented |
| Explore filters | Client-side on seed data |
| Template detail | Static paths for 12 templates |
| Custom design POST without DB | Returns 503 with clear message |

## Phase 2 (manual)

| Test | Expected |
|------|----------|
| Register new user | 201, auto sign-in, lands on dashboard |
| Log out / log in | Session restored; `/dashboard` requires login |
| Create invitation | Row in DB; appears in My Invitations |
| Delete invitation | Removed for owner only |
| PATCH profile | Settings saved |
| Another user's invitation ID | 404 on DELETE/GET |

## Phase 4 (manual)

| Test | Expected |
|------|----------|
| Upload gallery image | `public/invites/...` URL; visible on live invite |
| Opening animation | Envelope/cinematic; skip works |
| Share API | QR + public URL + WhatsApp |
| Password invite | Gate + cookie; RSVP blocked until unlock |
| Public RSVP | Row in `RsvpResponse`; duplicate email 409 |
| Visibility UNLISTED | Page loads; `robots` noindex |

## Phase 7 canvas (manual)

| Test | Expected |
|------|----------|
| Enable canvas layout | Stage appears in preview |
| Drag text block | Position updates; autosave |
| Typography inspector | Font/size/color on live invite |
| Publish canvas invite | Custom hero + events below |

## Phase 6 experience (manual)

| Test | Expected |
|------|----------|
| Font picker | Hindi/Marathi/English fonts render on invite |
| Gallery | Cloudinary or local images visible |
| Audio upload | MP3 plays after tap on live invite |
| Opening | Mandala/curtain/envelope + entrance animation |
| Countdown | Set datetime in Couple panel; blocks appear |
| Event maps | Google Maps link opens |

## Phase 5 (manual)

| Test | Expected |
|------|----------|
| RSVP dashboard | Stats match submissions; filter works |
| Export RSVP CSV | Valid columns and rows |
| Guest list CRUD | Add/remove guest; export CSV |
| RSVP settings | Require email, deadline, max guests enforced |
| Delete RSVP | Row removed; stats update |

## Master prompt journey (TESTS 1–20)

Further tests in later phases (RSVP dashboard, payments, AI).