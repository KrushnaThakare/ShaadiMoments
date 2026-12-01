# M9 — Reels export (client preview)

## What ships today

**Download Reels WebM** in the Motion panel captures the editor’s **Reels 9:16** preview frame-by-frame:

- Invitation content + Lottie + WebM overlays at the composed size
- Output: `shaadi-reels-9x16.webm` (VP9 when supported)
- Runs in the browser via `html-to-image` + `MediaRecorder` (no server FFmpeg yet)

## Limitations

- Best effort in Chromium; may be slow for long compositions (prefer &lt; 15s)
- Fonts/images must be same-origin or CORS-friendly for snapshots
- Not yet a broadcast-grade export; server-side Remotion/FFmpeg is the next step

## Tips

1. Switch preview to **Reels 9:16**
2. Pause playback before export
3. Set composition length to match your story
4. Add **Golden Dust (WebM)** for cinematic particles over the invite