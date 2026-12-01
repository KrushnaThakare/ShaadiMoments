# Phase 8 — Motion playback (M8a–M8c foundation)

## Shipped in this wave

| Milestone | Feature |
|-----------|---------|
| **M8a** | GSAP layer transforms + Lottie playback via `MotionPreview` |
| **M8b** | Dark **Motion library** panel with categories; only `ready` assets are addable |
| **M8c (partial)** | Layer list, scrubber, start/end/position/opacity, duplicate/delete |

## Data

Motion timeline is stored in `Invitation.sections` as a second JSON block:

```json
{ "type": "motionTimeline", "version": 1, "layers": [...] }
```

Canvas blocks remain `{ "version": 1, "blocks": [...] }` in the same array when canvas mode is on.

## Editor

1. Open **Motion** in the left nav.
2. Pick **Sparkles & Magical** → **Golden Shimmer** → **Add to timeline**.
3. Save (autosave). Publish and open the live invite — sparkle overlays the invitation during the layer’s time range.

## Assets

- Registry: `content/motion-assets/index.json`
- Bundled Lottie: `public/assets/lottie/sparkle-shimmer.json`
- Add more packs under `public/assets/` and register with `"status": "ready"`.

## Not yet

- WebM overlays, Rive, GSAP scene presets
- Drag timeline bars, full CapCut-style multi-track UI
- Video export (M9)