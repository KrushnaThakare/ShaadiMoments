import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
  type CloudinaryUploadResult,
} from "@/lib/cloudinary";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "invites");

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 5 * 1024 * 1024;

export type SavedInvitationImage = {
  url: string;
  relativePath?: string;
  metadata?: Record<string, unknown>;
};

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_TYPES.has(file.type)) {
    return "Only JPEG, PNG, WebP, or GIF images are allowed.";
  }
  if (file.size > MAX_BYTES) {
    return "Image must be 5MB or smaller.";
  }
  return null;
}

function preferCloudinary(): boolean {
  const provider = process.env.STORAGE_PROVIDER?.trim().toLowerCase();
  if (provider === "local") return false;
  if (provider === "cloudinary") return isCloudinaryConfigured();
  return isCloudinaryConfigured();
}

export async function saveInvitationImage(
  invitationId: string,
  file: File,
): Promise<SavedInvitationImage> {
  const err = validateImageFile(file);
  if (err) throw new Error(err);

  const buffer = Buffer.from(await file.arrayBuffer());

  if (preferCloudinary()) {
    let uploaded: CloudinaryUploadResult;
    try {
      uploaded = await uploadImageToCloudinary(invitationId, file, buffer);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Cloudinary upload failed";
      throw new Error(message);
    }
    return {
      url: uploaded.url,
      metadata: { provider: "cloudinary", publicId: uploaded.publicId },
    };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const safeExt = ["jpeg", "jpg", "png", "webp", "gif"].includes(ext) ? ext : "jpg";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
  const dir = path.join(UPLOAD_ROOT, invitationId);

  await mkdir(dir, { recursive: true });
  const absolute = path.join(dir, filename);
  await writeFile(absolute, buffer);

  const relativePath = path.join("invites", invitationId, filename).replace(/\\/g, "/");
  return {
    url: `/${relativePath}`,
    relativePath,
    metadata: { provider: "local" },
  };
}