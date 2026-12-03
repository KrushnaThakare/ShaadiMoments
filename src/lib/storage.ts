import {
  cloudinaryConfigStatus,
  isCloudinaryConfigured,
  uploadAudioToCloudinary,
  uploadImageToCloudinary,
  uploadMotionVideoToCloudinary,
  type CloudinaryUploadResult,
} from "@/lib/cloudinary";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "invites");

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const ALLOWED_AUDIO_TYPES = new Set(["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/ogg", "audio/webm", "audio/mp4"]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_AUDIO_BYTES = 15 * 1024 * 1024;
const MAX_MOTION_VIDEO_BYTES = 40 * 1024 * 1024;
const ALLOWED_MOTION_VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);

export type SavedInvitationImage = {
  url: string;
  relativePath?: string;
  metadata?: Record<string, unknown>;
  storageWarning?: string;
};

export function validateImageFile(file: File): string | null {
  const type = file.type || guessMimeFromName(file.name);
  if (!ALLOWED_IMAGE_TYPES.has(type)) {
    return "Only JPEG, PNG, WebP, or GIF images are allowed.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be 10MB or smaller.";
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
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  if (ext === "gif") return "image/gif";
  return "";
}

function storageProvider(): "cloudinary" | "local" {
  const provider = process.env.STORAGE_PROVIDER?.trim().toLowerCase();
  if (provider === "local") return "local";
  if (provider === "cloudinary" && isCloudinaryConfigured()) return "cloudinary";
  if (isCloudinaryConfigured()) return "cloudinary";
  return "local";
}

function requireCloudinaryOnly(): boolean {
  return process.env.STORAGE_REQUIRE_CLOUDINARY === "true";
}

async function tryCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
  kind: "image" | "audio",
): Promise<CloudinaryUploadResult> {
  if (kind === "audio") return uploadAudioToCloudinary(invitationId, file, buffer);
  return uploadImageToCloudinary(invitationId, file, buffer);
}

export async function saveInvitationImage(
  invitationId: string,
  file: File,
): Promise<SavedInvitationImage> {
  const err = validateImageFile(file);
  if (err) throw new Error(err);

  const buffer = Buffer.from(await file.arrayBuffer());
  const provider = storageProvider();

  if (provider === "cloudinary") {
    try {
      const uploaded = await tryCloudinary(invitationId, file, buffer, "image");
      return {
        url: uploaded.url,
        metadata: { provider: "cloudinary", publicId: uploaded.publicId },
      };
    } catch (error) {
      if (requireCloudinaryOnly()) {
        throw error instanceof Error ? error : new Error("Cloudinary upload failed");
      }
      const local = await saveInvitationImageLocal(invitationId, file, buffer);
      const status = cloudinaryConfigStatus();
      return {
        ...local,
        storageWarning: `Cloudinary failed (${error instanceof Error ? error.message : "unknown"}). Saved locally. ${
          status.reason ?? "Check CLOUDINARY_URL on the server."
        }`,
      };
    }
  }

  return saveInvitationImageLocal(invitationId, file, buffer);
}

async function saveInvitationImageLocal(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<SavedInvitationImage> {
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
  const provider = storageProvider();

  if (provider === "cloudinary") {
    try {
      const uploaded = await tryCloudinary(invitationId, file, buffer, "audio");
      return {
        url: uploaded.url,
        metadata: { provider: "cloudinary", publicId: uploaded.publicId, resourceType: "video" },
      };
    } catch (error) {
      if (requireCloudinaryOnly()) {
        throw error instanceof Error ? error : new Error("Cloudinary upload failed");
      }
      const local = await saveInvitationAudioLocal(invitationId, file, buffer);
      const status = cloudinaryConfigStatus();
      return {
        ...local,
        storageWarning: `Cloudinary failed (${error instanceof Error ? error.message : "unknown"}). Saved locally. ${
          status.reason ?? "Check CLOUDINARY_URL on the server."
        }`,
      };
    }
  }

  return saveInvitationAudioLocal(invitationId, file, buffer);
}

async function saveInvitationAudioLocal(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<SavedInvitationAudio> {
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

export function validateMotionVideoFile(file: File): string | null {
  const type = file.type || guessMimeFromName(file.name);
  const ext = file.name.split(".").pop()?.toLowerCase();
  const okType = ALLOWED_MOTION_VIDEO_TYPES.has(type) || ext === "mp4" || ext === "webm" || ext === "mov";
  if (!okType) {
    return "Use MP4 or WebM video for motion overlays (max 40MB).";
  }
  if (file.size > MAX_MOTION_VIDEO_BYTES) {
    return "Motion video must be 40MB or smaller.";
  }
  return null;
}

function motionVideoFormat(file: File): "mp4" | "webm" {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext === "webm" || file.type === "video/webm") return "webm";
  return "mp4";
}

export async function saveInvitationMotionVideo(
  invitationId: string,
  file: File,
): Promise<SavedInvitationImage & { videoFormat: "mp4" | "webm" }> {
  const err = validateMotionVideoFile(file);
  if (err) throw new Error(err);

  const buffer = Buffer.from(await file.arrayBuffer());
  const provider = storageProvider();
  const videoFormat = motionVideoFormat(file);

  if (provider === "cloudinary") {
    try {
      const uploaded = await uploadMotionVideoToCloudinary(invitationId, file, buffer);
      return {
        url: uploaded.url,
        videoFormat,
        metadata: { provider: "cloudinary", publicId: uploaded.publicId, resourceType: "video" },
      };
    } catch (error) {
      if (requireCloudinaryOnly()) {
        throw error instanceof Error ? error : new Error("Cloudinary upload failed");
      }
      const local = await saveInvitationMotionVideoLocal(invitationId, file, buffer);
      const status = cloudinaryConfigStatus();
      return {
        ...local,
        videoFormat,
        storageWarning: `Cloudinary failed (${error instanceof Error ? error.message : "unknown"}). Saved locally. ${
          status.reason ?? "Check CLOUDINARY_URL on the server."
        }`,
      };
    }
  }

  const local = await saveInvitationMotionVideoLocal(invitationId, file, buffer);
  return { ...local, videoFormat };
}

async function saveInvitationMotionVideoLocal(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<SavedInvitationImage> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "mp4";
  const safeExt = ["mp4", "webm", "mov"].includes(ext) ? (ext === "mov" ? "mp4" : ext) : "mp4";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
  const dir = path.join(UPLOAD_ROOT, invitationId, "motion");
  await mkdir(dir, { recursive: true });
  const absolute = path.join(dir, filename);
  await writeFile(absolute, buffer);
  const relativePath = path.join("invites", invitationId, "motion", filename).replace(/\\/g, "/");
  return {
    url: `/${relativePath}`,
    relativePath,
    metadata: { provider: "local" },
  };
}