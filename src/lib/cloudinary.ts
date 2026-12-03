import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { Readable } from "stream";

function readEnv(name: string): string | undefined {
  const v = process.env[name]?.trim();
  return v || undefined;
}

export function cloudinaryConfigStatus(): {
  configured: boolean;
  mode: "url" | "split" | "none";
  reason?: string;
} {
  const url = readEnv("CLOUDINARY_URL");
  if (url) {
    if (!url.toLowerCase().startsWith("cloudinary://")) {
      return { configured: false, mode: "none", reason: "CLOUDINARY_URL must start with cloudinary://" };
    }
    return { configured: true, mode: "url" };
  }
  const cloud = readEnv("CLOUDINARY_CLOUD_NAME");
  const key = readEnv("CLOUDINARY_API_KEY");
  const secret = readEnv("CLOUDINARY_API_SECRET");
  if (cloud && key && secret) return { configured: true, mode: "split" };
  if (cloud || key || secret) {
    return { configured: false, mode: "none", reason: "Set all of CLOUDINARY_CLOUD_NAME, API_KEY, and API_SECRET" };
  }
  return { configured: false, mode: "none", reason: "Cloudinary credentials not set" };
}

export function isCloudinaryConfigured(): boolean {
  return cloudinaryConfigStatus().configured;
}

export function cloudinaryUploadFolder(): string {
  return readEnv("CLOUDINARY_FOLDER") ?? "shaadi-moments/invites";
}

export function configureCloudinary(): void {
  if (readEnv("CLOUDINARY_URL")) {
    cloudinary.config(true);
    return;
  }
  cloudinary.config({
    cloud_name: readEnv("CLOUDINARY_CLOUD_NAME"),
    api_key: readEnv("CLOUDINARY_API_KEY"),
    api_secret: readEnv("CLOUDINARY_API_SECRET"),
    secure: true,
  });
}

export type CloudinaryUploadResult = {
  url: string;
  publicId: string;
};

function cloudinaryErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "message" in error) {
    const msg = String((error as { message: string }).message);
    if (msg.includes("Invalid cloud_name")) return "Cloudinary cloud name is invalid. Check CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME.";
    if (msg.includes("Invalid api_key") || msg.includes("401")) {
      return "Cloudinary API key rejected. Verify API key and secret in Render environment.";
    }
    return msg;
  }
  return "Cloudinary upload failed";
}

function uploadBuffer(
  buffer: Buffer,
  options: Record<string, unknown>,
): Promise<UploadApiResponse> {
  if (!isCloudinaryConfigured()) {
    return Promise.reject(new Error("Cloudinary is not configured"));
  }
  configureCloudinary();

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err || !result) {
        reject(err ?? new Error("Empty Cloudinary response"));
        return;
      }
      resolve(result);
    });
    Readable.from(buffer).pipe(uploadStream);
  });
}

export async function uploadImageToCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<CloudinaryUploadResult> {
  const folder = `${cloudinaryUploadFolder()}/${invitationId}`;
  const mime = file.type || "image/jpeg";

  try {
    const result = await uploadBuffer(buffer, {
      folder,
      resource_type: "image",
      overwrite: false,
      unique_filename: true,
      format: mime.split("/")[1] || undefined,
    });
    return { url: result.secure_url, publicId: result.public_id };
  } catch (error) {
    throw new Error(cloudinaryErrorMessage(error));
  }
}

export async function uploadAudioToCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<CloudinaryUploadResult> {
  const folder = `${cloudinaryUploadFolder()}/${invitationId}/audio`;

  try {
    const result = await uploadBuffer(buffer, {
      folder,
      resource_type: "video",
      overwrite: false,
      unique_filename: true,
    });
    return { url: result.secure_url, publicId: result.public_id };
  } catch (error) {
    throw new Error(cloudinaryErrorMessage(error));
  }
}

export async function uploadMotionVideoToCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<CloudinaryUploadResult> {
  const folder = `${cloudinaryUploadFolder()}/${invitationId}/motion`;

  try {
    const result = await uploadBuffer(buffer, {
      folder,
      resource_type: "video",
      overwrite: false,
      unique_filename: true,
    });
    return { url: result.secure_url, publicId: result.public_id };
  } catch (error) {
    throw new Error(cloudinaryErrorMessage(error));
  }
}

export async function deleteCloudinaryAsset(
  publicId: string,
  resourceType: "image" | "video" = "image",
): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  await deleteCloudinaryAsset(publicId, "image");
}

export function cloudinaryPublicIdFromMetadata(metadata: unknown): string | null {
  if (!metadata || typeof metadata !== "object") return null;
  const m = metadata as { provider?: string; publicId?: string };
  if (m.provider === "cloudinary" && m.publicId) return m.publicId;
  return null;
}