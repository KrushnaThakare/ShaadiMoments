import registry from "@/../content/motion-assets/index.json";
import { MOTION_ASSET_ALIASES } from "@/lib/motion/asset-aliases";

export type MotionAssetFormat = "lottie" | "webm" | "mp4" | "rive" | "gsap-preset" | "audio";

export type MotionAssetStatus = "ready" | "import_required";

export interface MotionAssetEntry {
  id: string;
  name: string;
  categoryId: string;
  format: MotionAssetFormat;
  /** Public URL path or CDN URL */
  src?: string;
  thumbnail?: string;
  durationMs?: number;
  hasAlpha?: boolean;
  license?: string;
  status: MotionAssetStatus;
  /** How the WebM composites over the invite (black matte → screen). */
  blendMode?: "screen" | "normal";
  notes?: string;
}

export interface MotionAssetCategory {
  id: string;
  label: string;
  assets: MotionAssetEntry[];
}

export function listMotionCategories(): MotionAssetCategory[] {
  return registry.categories as MotionAssetCategory[];
}

export function getReadyAssets(): MotionAssetEntry[] {
  return listMotionCategories().flatMap((c) =>
    c.assets.filter(
      (a) => a.status === "ready" && (a.src || a.format === "gsap-preset"),
    ),
  );
}

export function getMotionAssetById(
  assetId: string,
  customAssets: MotionAssetEntry[] = [],
): MotionAssetEntry | undefined {
  const resolved = MOTION_ASSET_ALIASES[assetId] ?? assetId;
  const custom = customAssets.find((a) => a.id === resolved);
  if (custom) return custom;
  for (const cat of listMotionCategories()) {
    const hit = cat.assets.find((a) => a.id === resolved);
    if (hit) return hit;
  }
  return undefined;
}

/** Raster video overlays (bundled WebM or uploaded MP4/WebM). */
export function isVideoOverlayFormat(format: MotionAssetFormat | undefined): boolean {
  return format === "webm" || format === "mp4";
}

export function resolveMotionAssetId(assetId: string): string {
  return MOTION_ASSET_ALIASES[assetId] ?? assetId;
}