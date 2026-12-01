import registry from "@/../content/motion-assets/index.json";
import { MOTION_ASSET_ALIASES } from "@/lib/motion/asset-aliases";

export type MotionAssetFormat = "lottie" | "webm" | "rive" | "gsap-preset" | "audio";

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

export function getMotionAssetById(assetId: string): MotionAssetEntry | undefined {
  const resolved = MOTION_ASSET_ALIASES[assetId] ?? assetId;
  for (const cat of listMotionCategories()) {
    const hit = cat.assets.find((a) => a.id === resolved);
    if (hit) return hit;
  }
  return undefined;
}

export function resolveMotionAssetId(assetId: string): string {
  return MOTION_ASSET_ALIASES[assetId] ?? assetId;
}