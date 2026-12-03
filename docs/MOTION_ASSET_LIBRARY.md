# Motion asset library — product tier

## What changed

We **removed** toy-style Lottie assets (cartoon star / pulsing heart). The library is now **cinematic-first**:

| Format | Use |
|--------|-----|
| **WebM (VP9 + alpha)** | Particles, light leaks, grain, transitions — 720×1280 |
| **MP4 (uploaded)** | Your petals, curtains, etc. — **Motion panel → upload** → **My uploads** → Add to timeline |
| **GSAP presets** | Frames, vignettes, typography shimmer, wedding line art |

All **13 categories** from the product brief are populated with at least one **ready** asset.

## Categories → assets

See `content/motion-assets/index.json` (version 2). Highlights:

- **Cinematic Light** — 6 overlays (warm/cool leak, flare, grain, vignette)
- **Golden Particles / Sparkles** — bokeh + micro glitter (not star icons)
- **Transitions / Curtains** — sweeps and reveals
- **Frames / Typography** — GSAP ornate frame & shimmer band

## Legacy invitations

Old layer IDs map automatically:

| Old | New |
|-----|-----|
| `sparkle-shimmer-gold` | `micro-glitter-field` |
| `heart-pulse-rose` | `romantic-bokeh-rose` |
| `golden-dust-webm` | `bokeh-gold-cinematic` |

## Regenerating overlays

```bash
bash scripts/generate-cinematic-overlays.sh public/assets/overlays
```

## Importing premium packs

Drop files under `public/assets/{overlays,lottie}/` and register in `index.json` with `status: "ready"`. Use `import_required` only when the file is genuinely missing.

## Next quality tier

- Licensed LottieFiles / Storyblocks WebM packs (attribution in `license` field)
- Server MP4 export for Instagram-safe encoding