import { v2 as cloudinary } from "cloudinary";

function readEnv(name: string): string | undefined {
  const v = process.env[name]?.trim();
  return v || undefined;
}

export function isCloudinaryConfigured(): boolean {
  if (readEnv("CLOUDINARY_URL")) return true;
  return Boolean(
    readEnv("CLOUDINARY_CLOUD_NAME") &&
      readEnv("CLOUDINARY_API_KEY") &&
      readEnv("CLOUDINARY_API_SECRET"),
  );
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

export async function uploadImageToCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<CloudinaryUploadResult> {
  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary is not configured");
  }
  configureCloudinary();

  const folder = `${cloudinaryUploadFolder()}/${invitationId}`;
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
    overwrite: false,
    unique_filename: true,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

export async function uploadAudioToCloudinary(
  invitationId: string,
  file: File,
  buffer: Buffer,
): Promise<CloudinaryUploadResult> {
  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary is not configured");
  }
  configureCloudinary();

  const folder = `${cloudinaryUploadFolder()}/${invitationId}/audio`;
  const dataUri = `data:${file.type || "audio/mpeg"};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "video",
    overwrite: false,
    unique_filename: true,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

export async function deleteCloudinaryAsset(
  publicId: string,
  resourceType: "image" | "video" = "image",
): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

/** @deprecated use deleteCloudinaryAsset */
export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  await deleteCloudinaryAsset(publicId, "image");
}

export function cloudinaryPublicIdFromMetadata(metadata: unknown): string | null {
  if (!metadata || typeof metadata !== "object") return null;
  const m = metadata as { provider?: string; publicId?: string };
  if (m.provider === "cloudinary" && m.publicId) return m.publicId;
  return null;
}
