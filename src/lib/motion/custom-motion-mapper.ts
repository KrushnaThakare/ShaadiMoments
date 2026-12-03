import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import {
  MOTION_UPLOADS_SECTION_TYPE,
  MOTION_UPLOADS_SECTION_VERSION,
  type MotionUploadsSection,
} from "@/lib/motion/custom-motion-types";

function normalizeUpload(raw: unknown): MotionAssetEntry | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === "string" ? o.id : null;
  const name = typeof o.name === "string" ? o.name : "Upload";
  const format = o.format;
  if (!id) return null;
  if (format !== "mp4" && format !== "webm") return null;
  const src = typeof o.src === "string" ? o.src : undefined;
  if (!src) return null;
  return {
    id,
    name,
    categoryId: "my-uploads",
    format,
    src,
    thumbnail: typeof o.thumbnail === "string" ? o.thumbnail : undefined,
    durationMs: Number(o.durationMs) || 8000,
    hasAlpha: o.hasAlpha === true,
    license: typeof o.license === "string" ? o.license : "Uploaded by you",
    status: "ready",
    blendMode: o.blendMode === "normal" ? "normal" : "screen",
  };
}

export function motionUploadsFromSections(sections: unknown): MotionAssetEntry[] {
  if (!sections) return [];
  const pick = (entry: unknown): Record<string, unknown> | null => {
    if (!entry || typeof entry !== "object") return null;
    if ((entry as { type?: string }).type !== MOTION_UPLOADS_SECTION_TYPE) return null;
    return entry as Record<string, unknown>;
  };

  let payload: Record<string, unknown> | null = null;
  if (Array.isArray(sections)) {
    payload = pick(sections.find((s) => pick(s)));
  }
  if (!payload) return [];

  const assets = Array.isArray(payload.assets)
    ? payload.assets.map(normalizeUpload).filter((a): a is MotionAssetEntry => a !== null)
    : [];
  return assets;
}

export function motionUploadsSectionFromAssets(assets: MotionAssetEntry[]): MotionUploadsSection | null {
  if (assets.length === 0) return null;
  return {
    type: MOTION_UPLOADS_SECTION_TYPE,
    version: MOTION_UPLOADS_SECTION_VERSION,
    assets,
  };
}