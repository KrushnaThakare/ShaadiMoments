# Phase 7 — Visual canvas editor (MVP)

## What shipped

- **Layout mode** — `template` (default) or `canvas` in editor **Layout** panel
- **Canvas stage** — Drag text/image blocks (percent-based x/y/width)
- **Text blocks** — Font picker, size, line height, letter spacing, color, align, z-index
- **Image blocks** — Upload via Media API; adjustable height/width %
- **Background** — Solid color or image URL with overlay
- **Persistence** — Saved in `Invitation.sections` JSON (versioned)
- **Live invite** — Canvas hero + events, gallery, RSVP below (template hero hidden)

## Data model

`sections` stores:

```json
[
  {
    "version": 1,
    "stageHeight": 720,
    "background": { "kind": "color", "value": "#F8F5EF" },
    "blocks": [ ... ]
  }
]
```

`settings.layoutMode` = `"canvas"` enables public canvas.

## Manual test

1. Editor → **Layout** → Canvas layout
2. **Canvas** panel → add text, drag on preview; edit font/colors
3. Save → publish → live invite shows custom stage
4. Switch back to Template → classic layout returns

## Not yet (Phase 7b+)

- Resize handles, rotation, snap grid
- Texture overlays, multi-page canvas
- Undo/redo, component library
- Full replacement of template (all content on canvas only)

See `docs/PRODUCT_EXPERIENCE.md` for the long-term Canva-like roadmap.