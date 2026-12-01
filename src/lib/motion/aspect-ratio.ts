import type { MotionAspectRatio } from "@/lib/motion/motion-types";

export function motionAspectClass(ratio: MotionAspectRatio): string {
  switch (ratio) {
    case "16:9":
      return "aspect-video";
    case "1:1":
      return "aspect-square";
    case "9:16":
    default:
      return "aspect-[9/16]";
  }
}