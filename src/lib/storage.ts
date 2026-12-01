import {
  isCloudinaryConfigured,
  uploadAudioToCloudinary,
  uploadImageToCloudinary,
  type CloudinaryUploadResult,
} from "@/lib/cloudinary";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "invites");

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const ALLOWED_AUDIO_TYPES = new Set(["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/ogg", "audio/webm", "audio/mp4"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_AUDIO_BYTES = 15 * 1024 * 1024;

export type SavedInvitationImage = {
  url: string;
  relativePath?: string;
  metadata?: Record<string, unknown>;
};

export function validateImageFile(file: File): string | null {
  const type = file.type || guessMimeFromName(file.name);
  if (!ALLOWED_IMAGE_TYPES.has(type)) {
    return "Only JPEG, PNG, WebP, or GIF images are allowed.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be 5MB or smaller.";
  }
  return null;
}

export function validateAudioFile(file: File): string | null {
  const type = file.type || guessMimeFromName(file.name);
  const ext = file.name.split(".").pop()?.toLowerCase();
  const okType = ALLOWED_AUDIO_TYPES.has(type) || ext === "mp3" || ext === "wav" || ext === "ogg";
  if (!okType) {
    return "Use MP3, WAV, or OGG audio.";
  }
  if (file.size > MAX_AUDIO_BYTES) {
    return "Audio must be 15MB or smaller.";
  }
  return null;
}

function guessMimeFromName(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "mp3") return "audio/mpeg";
  if (ext === "wav") return "audio/wav";
  if (ext === "ogg") return "audio/ogg";
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  return "";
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

export type SavedInvitationAudio = SavedInvitationImage;

export async function saveInvitationAudio(
  invitationId: string,
  file: File,
): Promise<SavedInvitationAudio> {
  const err = validateAudioFile(file);
  if (err) throw new Error(err);

  const buffer = Buffer.from(await file.arrayBuffer());

  if (preferCloudinary()) {
    const uploaded = await uploadAudioToCloudinary(invitationId, file, buffer);
    return {
      url: uploaded.url,
      metadata: { provider: "cloudinary", publicId: uploaded.publicId, resourceType: "video" },
    };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "mp3";
  const safeExt = ["mp3", "wav", "ogg", "m4a", "webm"].includes(ext) ? ext : "mp3";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
  const dir = path.join(UPLOAD_ROOT, invitationId, "audio");
  await mkdir(dir, { recursive: true });
  const absolute = path.join(dir, filename);
  await writeFile(absolute, buffer);
  const relativePath = path.join("invites", invitationId, "audio", filename).replace(/\\/g, "/");
  return {
    url: `/${relativePath}`,
    relativePath,
    metadata: { provider: "local" },
  };
}