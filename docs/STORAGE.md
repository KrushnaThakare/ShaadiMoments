# Invitation image storage

## Why Cloudinary on Render

Render’s web service disk is **ephemeral**. Files written to `public/invites/` disappear after redeploy. **Cloudinary** is a good fit:

- Persistent URLs and CDN delivery
- Server-side signed uploads (API secret stays on the server)
- Works with `next/image` via `res.cloudinary.com` in `next.config.ts`
- Free tier is enough for early production testing

## Setup (Cloudinary)

1. Create a free account at [cloudinary.com](https://cloudinary.com).
2. Dashboard → **API Keys** → copy **Cloud name**, **API Key**, **API Secret**.
3. Set in **`.env.local`** (Next) and **`.env`** (if you run scripts that need it):

```bash
STORAGE_PROVIDER=cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_FOLDER=shaadi-moments/invites
```

4. On **Render**, add the same variables under the web service **Environment** (Blueprint lists them in `render.yaml`).

## Behavior

| Config | Upload target |
|--------|----------------|
| `STORAGE_PROVIDER=cloudinary` + all `CLOUDINARY_*` set | Cloudinary folder `{CLOUDINARY_FOLDER}/{invitationId}/` |
| `STORAGE_PROVIDER=local` | Local `public/invites/` (dev only) |
| No Cloudinary creds | Falls back to local |

Deletes remove the Cloudinary asset when `metadata.publicId` is stored (new uploads). Old local rows are DB-only delete.

## Troubleshooting “Cloudinary failed”

1. **Render** → Environment → confirm `CLOUDINARY_URL` is the full string `cloudinary://API_KEY:API_SECRET@CLOUD_NAME` (no quotes, no spaces).
2. Redeploy after changing env vars.
3. **Local dev:** use `STORAGE_PROVIDER=local` unless you paste real Cloudinary creds in `.env.local`.
4. If cloud fails but you are not in strict mode, uploads **fall back to local** and the API returns a `warning` (images work until next Render redeploy).
5. Set `STORAGE_REQUIRE_CLOUDINARY=true` only when you want hard failures (production strict).

Uploads use **streaming** to Cloudinary (not giant base64), up to **10MB** images / **15MB** audio.

## Limits

- Max image size: **10MB**
- Types: JPEG, PNG, WebP, GIF

## S3

`S3_*` variables in `.env.example` are reserved for a future provider switch. Use Cloudinary for now unless you add a custom adapter.