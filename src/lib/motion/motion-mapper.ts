import {
  MOTION_SECTION_TYPE,
  MOTION_SECTION_VERSION,
  defaultMotionTimeline,
  type InvitationMotionTimeline,
  type MotionLayer,
  type MotionLayerKind,
} from "@/lib/motion/motion-types";
import { CANVAS_SECTION_VERSION, type InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import type { InvitationLayoutMode } from "@/lib/invitation/types";
import type { InvitationStory } from "@/lib/story/story-types";
import { motionUploadsSectionFromAssets } from "@/lib/motion/custom-motion-mapper";
import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import { storySectionFromModel } from "@/lib/story/story-mapper";

function clampPercent(n: number): number {
  return Math.min(100, Math.max(0, n));
}

export function normalizeMotionLayer(raw: unknown): MotionLayer | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === "string" ? o.id : null;
  const assetId = typeof o.assetId === "string" ? o.assetId : null;
  if (!id || !assetId) return null;

  const kind = o.kind;
  const layerKind: MotionLayerKind =
    kind === "webm" || kind === "mp4" || kind === "gsap-scene" || kind === "audio"
      ? kind
      : "lottie";

  return {
    id,
    assetId,
    kind: layerKind,
    startMs: Math.max(0, Number(o.startMs) || 0),
    endMs: Math.max(0, Number(o.endMs) || 5000),
    x: clampPercent(Number(o.x) ?? 50),
    y: clampPercent(Number(o.y) ?? 25),
    scale: Math.min(4, Math.max(0.1, Number(o.scale) || 1)),
    rotation: Number(o.rotation) || 0,
    opacity: Math.min(1, Math.max(0, Number(o.opacity) ?? 1)),
    zIndex: Number(o.zIndex) || 1,
    playbackSpeed: Math.min(3, Math.max(0.25, Number(o.playbackSpeed) || 1)),
    loop: o.loop !== false,
    locked: o.locked === true,
    hidden: o.hidden === true,
  };
}

function normalizeMotionPayload(payload: Record<string, unknown>): InvitationMotionTimeline | null {
  if (payload.type !== MOTION_SECTION_TYPE) return null;

  const base = defaultMotionTimeline();
  const layers = Array.isArray(payload.layers)
    ? payload.layers.map(normalizeMotionLayer).filter((l): l is MotionLayer => l !== null)
    : [];

  const aspect = payload.aspectRatio;
  const aspectRatio =
    aspect === "16:9" || aspect === "1:1" ? aspect : base.aspectRatio;

  return {
    type: MOTION_SECTION_TYPE,
    version: MOTION_SECTION_VERSION,
    enabled: payload.enabled !== false,
    fps: Math.min(60, Math.max(12, Number(payload.fps) || base.fps)),
    durationMs: Math.min(120_000, Math.max(1000, Number(payload.durationMs) || base.durationMs)),
    aspectRatio,
    layers,
  };
}

export function motionFromSections(sections: unknown): InvitationMotionTimeline | null {
  if (!sections) return null;

  if (Array.isArray(sections)) {
    const entry = sections.find(
      (s) => s && typeof s === "object" && (s as { type?: string }).type === MOTION_SECTION_TYPE,
    );
    if (!entry || typeof entry !== "object") return null;
    return normalizeMotionPayload(entry as Record<string, unknown>);
  }

  if (typeof sections === "object") {
    return normalizeMotionPayload(sections as Record<string, unknown>);
  }

  return null;
}

export function motionOrDefault(sections: unknown): InvitationMotionTimeline {
  return motionFromSections(sections) ?? defaultMotionTimeline();
}

export function motionSectionFromTimeline(timeline: InvitationMotionTimeline): InvitationMotionTimeline {
  return { ...timeline, type: MOTION_SECTION_TYPE, version: MOTION_SECTION_VERSION };
}

export function mergeEditorSections(opts: {
  layoutMode: InvitationLayoutMode | undefined;
  journeyMode?: "scroll" | "story";
  canvas: InvitationCanvasLayout;
  motion: InvitationMotionTimeline;
  story?: InvitationStory;
  motionUploads?: MotionAssetEntry[];
}): unknown[] {
  const parts: unknown[] = [];

  if (opts.layoutMode === "canvas") {
    parts.push({ ...opts.canvas, version: CANVAS_SECTION_VERSION });
  }

  if (opts.motion.layers.length > 0) {
    parts.push(motionSectionFromTimeline(opts.motion));
  }

  const storyJourney = opts.journeyMode === "story";
  const persistStory =
    opts.story &&
    opts.story.scenes.length > 0 &&
    (storyJourney || opts.story.enabled);

  if (persistStory && opts.story) {
    parts.push(
      storySectionFromModel({
        ...opts.story,
        enabled: storyJourney || opts.story.enabled,
      }),
    );
  }

  const uploadsSection = motionUploadsSectionFromAssets(opts.motionUploads ?? []);
  if (uploadsSection) parts.push(uploadsSection);

  return parts;
}