import registry from "@/../content/motion-assets/index.json";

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
    c.assets.filter((a) => a.status === "ready" && a.src),
  );
}

export function getMotionAssetById(assetId: string): MotionAssetEntry | undefined {
  for (const cat of listMotionCategories()) {
    const hit = cat.assets.find((a) => a.id === assetId);
    if (hit) return hit;
  }
  return undefined;
}