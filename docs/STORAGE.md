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
3. On the **API Keys** page, click **Reveal** / copy on **API Secret** (shown as `********` until you reveal it).

4. Either **one variable** (matches the copy icon on Cloudinary):

```bash
STORAGE_PROVIDER=cloudinary
CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUDINARY_CLOUD_NAME
CLOUDINARY_FOLDER=shaadi-moments/invites
```

   Or **three variables**:

```bash
STORAGE_PROVIDER=cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

5. On **Render**, add these under the web service **Environment** (never commit secrets to git).

## Behavior

| Config | Upload target |
|--------|----------------|
| `STORAGE_PROVIDER=cloudinary` + all `CLOUDINARY_*` set | Cloudinary folder `{CLOUDINARY_FOLDER}/{invitationId}/` |
| `STORAGE_PROVIDER=local` | Local `public/invites/` (dev only) |
| No Cloudinary creds | Falls back to local |

Deletes remove the Cloudinary asset when `metadata.publicId` is stored (new uploads). Old local rows are DB-only delete.

## Limits

- Max file size: **5MB**
- Types: JPEG, PNG, WebP, GIF

## S3

`S3_*` variables in `.env.example` are reserved for a future provider switch. Use Cloudinary for now unless you add a custom adapter.