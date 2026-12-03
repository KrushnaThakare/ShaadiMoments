/** M8 — motion timeline stored in `Invitation.sections` JSON (alongside canvas). */

export const MOTION_SECTION_TYPE = "motionTimeline" as const;
export const MOTION_SECTION_VERSION = 1 as const;

export type MotionLayerKind = "lottie" | "webm" | "mp4" | "gsap-scene" | "audio";

export type MotionAspectRatio = "9:16" | "16:9" | "1:1";

export interface MotionLayer {
  id: string;
  assetId: string;
  kind: MotionLayerKind;
  startMs: number;
  endMs: number;
  /** 0–100 % of stage width */
  x: number;
  /** 0–100 % of stage height */
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  playbackSpeed: number;
  loop: boolean;
  locked: boolean;
  hidden: boolean;
}

export interface InvitationMotionTimeline {
  type: typeof MOTION_SECTION_TYPE;
  version: typeof MOTION_SECTION_VERSION;
  enabled: boolean;
  fps: number;
  durationMs: number;
  aspectRatio: MotionAspectRatio;
  layers: MotionLayer[];
}

export function defaultMotionTimeline(): InvitationMotionTimeline {
  return {
    type: MOTION_SECTION_TYPE,
    version: MOTION_SECTION_VERSION,
    enabled: true,
    fps: 30,
    durationMs: 8000,
    aspectRatio: "9:16",
    layers: [],
  };
}

export function newMotionLayer(assetId: string, kind: MotionLayerKind = "lottie"): MotionLayer {
  return {
    id: crypto.randomUUID(),
    assetId,
    kind,
    startMs: 0,
    endMs: 5000,
    x: 50,
    y: 25,
    scale: 1,
    rotation: 0,
    opacity: 0.95,
    zIndex: 10,
    playbackSpeed: 1,
    loop: true,
    locked: false,
    hidden: false,
  };
}