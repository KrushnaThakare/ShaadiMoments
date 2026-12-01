# Phase 8 — Motion playback (M8a–M8c foundation)

## Shipped in this wave

| Milestone | Feature |
|-----------|---------|
| **M8a** | GSAP layer transforms + Lottie playback via `MotionPreview` |
| **M8b** | Dark **Motion library** panel with categories; only `ready` assets are addable |
| **M8c** | Layer list, scrubber, **draggable preview + timeline bars**, 9:16 Reels frame |

## Data

Motion timeline is stored in `Invitation.sections` as a second JSON block:

```json
{ "type": "motionTimeline", "version": 1, "layers": [...] }
```

Canvas blocks remain `{ "version": 1, "blocks": [...] }` in the same array when canvas mode is on.

## Editor

1. Open **Motion** in the left nav.
2. Pick a category (e.g. **Cinematic Light** or **Golden Particles**) → **Add to timeline**.
3. Save (autosave). Publish and open the live invite — sparkle overlays the invitation during the layer’s time range.

## Assets

- Registry: `content/motion-assets/index.json`
- Bundled Lottie: `public/assets/lottie/sparkle-shimmer.json`
- Add more packs under `public/assets/` and register with `"status": "ready"`.

## 9:16 + dragging

- Editor preview toggle **Reels 9:16** (default when Motion panel is open)
- Drag layers on the preview; **Lock** in layer settings
- Drag timeline bars; edge handles trim start/end
- Public invite: 9:16 frame when composition format is 9:16 (RSVP below the story)

## Asset library

21 cinematic assets across **all 13 categories** — see `docs/MOTION_ASSET_LIBRARY.md`. Childish star/heart Lotties were removed.

## Transform handles + WebM + export

- **Rotate** (top knob) and **scale** (corner) on selected layers
- **Golden Dust (WebM)** in Golden Particles
- **Download Reels WebM** — client-side M9 preview export (see `docs/M9_EXPORT.md`)

## Not yet

- Rive, server FFmpeg / Remotion
- Multi-track CapCut UI