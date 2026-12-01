# Product experience — analysis & roadmap

**Context:** Hosts compare Shaadi Moments to **Canva**, **CapCut**, and **wedding video intros** — they expect font lists, motion, audio upload, maps, and eventually a drag-and-drop canvas.

## What you reported (mapped to product work)

| Issue / ask | Root cause today | Now (this phase) | Later (honest scope) |
|-------------|------------------|------------------|----------------------|
| Fonts manual only | Free-text fields; only 3 fonts loaded in `layout.tsx` | Curated picker (EN + **Devanagari** for Hindi/Marathi) + Google Fonts loader on invites | Per-block typography on canvas |
| Images not showing | `next/image` + missing font/CSS; local disk on Render without Cloudinary | Robust `InviteImage`; Cloudinary on Render | Background remover, focal point |
| Music not playing | URL-only; no upload; browser needs tap; bad URLs | MP3/audio upload to Cloudinary; clearer play UI | Autoplay policy UX, fade in/out |
| Weak opening | Static divs, no motion library | More opening styles + **Enter** transition (Framer Motion) | Lottie/video intros, particles |
| No countdown | Display string only, no ISO date | Wedding date picker → live countdown | Timezone per event |
| Event locations | No maps URL in editor UI | Category icons + Google Maps link field | Apple Maps, Waze, embed |
| Limited palettes | 5 presets | +8 presets + custom color pickers | Upload background, texture overlays |
| Drag-drop text/layout | Renderer is fixed template | Documented as **Canvas Editor** milestone | Full Figma-like editor (multi-week) |

## Animation reference (video-tool mental model)

| Video / CapCut pattern | Shaadi Moments equivalent |
|------------------------|----------------------------|
| Intro title card | Opening overlay (envelope, mandala, cinematic) |
| Transition on cut | “Enter invitation” → content **fade / slide / scale** |
| Lower-thirds | Event rows with icons + venue |
| Countdown bumper | Days-until-wedding block |
| Background music | Uploaded MP3 + floating play control |
| Color grade (LUT) | Design palettes + custom hex pickers |
| Multi-layer timeline | **Future:** block-based canvas with z-index |

We intentionally ship **CSS + Framer Motion** first (lightweight, accessible). **Lottie / WebGL / particle systems** belong in a premium tier after core reliability.

## Phase numbering

| Phase | Focus |
|-------|--------|
| **6a** (this PR) | Fonts, images, audio upload, motion, countdown, event maps, palettes |
| **6b** | Per-event RSVP icons, email notifications |
| **7** (MVP) | Canvas layout: drag text/images, typography inspector — see `docs/PHASE7.md` |
| **7b** | Resize handles, textures, undo/redo |
| **8** | Monetization + premium motion packs |

See `TESTING.md` for manual checks after deploy.