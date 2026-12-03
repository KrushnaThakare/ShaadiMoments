import type { MotionAssetEntry } from "@/lib/motion/asset-registry";

export const MOTION_UPLOADS_SECTION_TYPE = "motionUploads" as const;
export const MOTION_UPLOADS_SECTION_VERSION = 1 as const;

export interface MotionUploadsSection {
  type: typeof MOTION_UPLOADS_SECTION_TYPE;
  version: typeof MOTION_UPLOADS_SECTION_VERSION;
  assets: MotionAssetEntry[];
}