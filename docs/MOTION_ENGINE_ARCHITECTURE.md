# Motion graphics & cinematic editor — architecture (your brief → our roadmap)

**Date:** 2026-12-01  
**Status:** Analysis + incremental build plan (does **not** replace current editor)

This document maps your 9-phase CapCut-style brief to **Shaadi Moments today** and a safe evolution path. Nothing here removes template mode, canvas MVP, RSVP, or publish flows.

---

## Phase 1 — Current architecture (as-is)

| Layer | Today | Your brief expects |
|--------|--------|---------------------|
| Framework | Next.js 15 App Router, React 19 | Same (good) |
| Invite editor | Panel-based + optional **canvas** (`sections` JSON) | Full stage + **timeline** |
| Animation | CSS keyframes on opening + entrance | GSAP / Lottie / WebM overlays |
| Assets | Cloudinary (images/audio) + local fallback | Registry + categories + thumbnails |
| Playback | Static web invite + opening overlay | Synchronized multi-layer preview |
| Export | **None** (web-only invite) | MP4/WebM with all layers |
| DB | `Invitation.sections`, `settings`, `design`, `opening` | + `motionTimeline` JSON (proposed) |

**Loading paths today**

- Template: `InvitationRenderer` ← Prisma JSON (`couple`, `design`, …)
- Canvas: `CanvasStage` ← `sections` v1 blocks
- Media: `POST /api/invitations/[id]/media` → Cloudinary or `public/invites/`
- Opening: `OpeningExperience` (CSS)

**What we must not break**

- Auth, publish, public `/invite/[slug]`, RSVP APIs
- `layoutMode: template | canvas`
- Existing invitations with empty or partial `sections`

---

## Alignment map (your phases → our milestones)

| Your phase | Goal | Our milestone | Depends on |
|------------|------|---------------|------------|
| **2** Animation engine | GSAP, Lottie, WebM, SVG | **M8a** Playback kernel | Asset registry |
| **3** Asset library | 13 categories, previews | **M8b** Asset browser UI | Registry + CDN |
| **4** Timeline | Layers, drag, trim | **M8c** Timeline editor | Playback kernel |
| **5** Motion quality | Easing, particles, parallax | **M8d** GSAP timelines + Lottie | Timeline |
| **6** Asset management | Folders + metadata | **M8b** (same) | `content/motion-assets/` |
| **7** Export engine | Video mirrors editor | **M9** Export service | Timeline + FFmpeg/wasm |
| **8** Performance | Lazy load, cache | Cross-cutting | Registry |
| **9** Design UI | Dark cinematic library | **M8b** | — |

We **do not** jump to export before timeline playback is correct in the browser.

---

## Proposed technical stack (incremental)

| Capability | Technology | When |
|------------|------------|------|
| Complex timelines | **GSAP** (+ optional `@gsap/react`) | M8a |
| Vector motion packs | **Lottie** (`@lottiefiles/dotlottie-react` or `lottie-react`) | M8a |
| Interactive kits | **Rive** (`@rive-app/react-canvas`) | Optional; after Lottie |
| Particles / SVG | Canvas 2D + small SVG libs | M8d |
| Cinematic overlays | **Transparent WebM** `<video>` layers | M8c |
| 3D | Three.js | Only if a template needs real 3D (defer) |
| Export | **Remotion** (React→video) or server **FFmpeg** | M9 |

**Rule:** no new CSS-only “fake” effects for petals, fabric, or fireworks — use Lottie/WebM/GSAP.

---

## Data model (additive)

Store in Prisma without migration first — use JSON on `Invitation`:

```ts
// settings.playbackMode: 'web' | 'motion'  (default 'web')
// motionTimeline: InvitationMotionTimeline (new JSON column OR nested in sections[1])

interface InvitationMotionTimeline {
  version: 1;
  fps: 30;
  durationMs: number;
  aspectRatio: "9:16" | "16:9" | "1:1";
  layers: MotionLayer[];
}

interface MotionLayer {
  id: string;
  assetId: string;        // registry id
  kind: "lottie" | "webm" | "gsap-scene" | "audio";
  startMs: number;
  endMs: number;
  x: number; y: number; scale: number; rotation: number; opacity: number;
  zIndex: number;
  loop: boolean;
  locked: boolean;
  hidden: boolean;
}
```

**Asset registry** (filesystem + JSON index, not hardcoded paths):

```
content/motion-assets/index.json
public/assets/{lottie,overlays,backgrounds,rive,audio,thumbnails}/...
```

Each asset entry: `id`, `name`, `category`, `format`, `src`, `thumbnail`, `durationMs`, `hasAlpha`, `license`, `status: ready | import_required`.

---

## Relationship to existing features

| Existing | Role in motion product |
|----------|-------------------------|
| **Template mode** | Default; “simple invite” for users who skip motion |
| **Canvas mode** | Static layout; can coexist above timeline (hero still) |
| **Opening panel** | Becomes **one optional timeline layer** (migrate presets → Lottie) |
| **Media / Cloudinary** | User uploads + hosted audio; timeline references URLs |
| **Music controls** | Sync to timeline `startMs` / fade via GSAP |

---

## Implementation waves (incremental)

### Wave A — Fix + foundation (this PR)

- Cloudinary stream upload, clearer errors, local fallback when cloud fails
- `.env.example` defaults `STORAGE_PROVIDER=local` for dev
- `docs/MOTION_ENGINE_ARCHITECTURE.md` (this file)
- `content/motion-assets/index.json` shell (categories, **no fake assets**)

### Wave B — M8a Playback kernel (shipped — see `docs/PHASE8_MOTION.md`)

- GSAP + `lottie-react` v3 in `MotionPreview` / `MotionLottieLayer`
- One bundled Lottie: Golden Shimmer (`public/assets/lottie/sparkle-shimmer.json`)
- Editor **Motion** panel: add layer from registry

### Wave C — M8b Asset browser (shipped foundation)

- Dark cinematic library UI in Motion panel
- Categories; empty slots show **import required** (no fake assets)

### Wave C2 — M8c Timeline (partial)

- Scrubber, layer inspector, duplicate/delete — drag bars next

### Wave D — M8c Timeline

- Horizontal timeline under canvas; drag layer bars; inspector binds to `MotionLayer`
- Sync opening + entrance with GSAP instead of CSS-only

### Wave E — M9 Export

- Remotion composition that reads same JSON as preview
- Do not ship export until preview pixel-matches composition

---

## What we are **not** doing yet

- Full CapCut parity in one release
- Fake buttons or placeholder previews
- Replacing the dashboard or auth
- Three.js unless a template requires it

---

## Cloudinary troubleshooting (upload failures)

| Symptom | Cause | Fix |
|---------|--------|-----|
| “Cloudinary is not configured” | `STORAGE_PROVIDER=cloudinary` but empty creds | Set `CLOUDINARY_URL` on Render **or** use `STORAGE_PROVIDER=local` locally |
| Invalid API key / 401 | Wrong secret or rotated key | Re-copy from Cloudinary → Render env → redeploy |
| Works locally, fails on Render | Ephemeral disk only; cloud required | `CLOUDINARY_URL=cloudinary://KEY:SECRET@dpk0zm8lv` |
| Generic “upload failed” | Old base64 path / size | **Fixed:** stream upload in `src/lib/cloudinary.ts` |

After deploy, successful uploads return `storage: "cloudinary"` in the media API JSON.

---

## Decision needed from you (when ready)

1. **Primary export target:** vertical 9:16 (Reels/WhatsApp) vs 16:9?
2. **Asset source:** curate free Lottie packs first vs budget for premium WebM overlays?
3. **Editor IA:** new **“Motion”** top-level panel vs sub-tab under Opening?

Until then, we keep **template + canvas + RSVP** stable and grow motion alongside.