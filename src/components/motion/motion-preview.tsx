"use client";

import { MotionGsapSceneLayer } from "@/components/motion/motion-gsap-scene-layer";
import { MotionLottieLayer } from "@/components/motion/motion-lottie-layer";
import { MotionWebmLayer } from "@/components/motion/motion-webm-layer";
import { motionAspectClass } from "@/lib/motion/aspect-ratio";
import type { InvitationMotionTimeline, MotionLayer } from "@/lib/motion/motion-types";
import { useMotionPlayback } from "@/lib/motion/use-motion-playback";
import { useRef } from "react";

interface MotionPreviewProps {
  timeline: InvitationMotionTimeline;
  autoPlay?: boolean;
  scrubTimeMs?: number;
  className?: string;
  children?: React.ReactNode;
  editing?: boolean;
  frameAspect?: boolean;
  selectedLayerId?: string | null;
  onSelectLayer?: (id: string | null) => void;
  onLayerPatch?: (id: string, partial: Partial<MotionLayer>) => void;
}

function MotionOverlay({
  timeline,
  timeMs,
  editing,
  selectedLayerId,
  onSelectLayer,
  onLayerPatch,
  stageRef,
}: {
  timeline: InvitationMotionTimeline;
  timeMs: number;
  editing: boolean;
  selectedLayerId: string | null;
  onSelectLayer?: (id: string | null) => void;
  onLayerPatch?: (id: string, partial: Partial<MotionLayer>) => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${editing ? "" : "pointer-events-none"}`}
      aria-hidden={!editing}
      onClick={editing ? () => onSelectLayer?.(null) : undefined}
    >
      {[...timeline.layers]
        .sort((a, b) => a.zIndex - b.zIndex)
        .map((layer) => {
          const common = {
            layer,
            timeMs,
            editing,
            selected: selectedLayerId === layer.id,
            stageRef,
            onSelect: () => onSelectLayer?.(layer.id),
            onPositionChange: (x: number, y: number) => onLayerPatch?.(layer.id, { x, y }),
            onLayerPatch: (partial: Partial<MotionLayer>) => onLayerPatch?.(layer.id, partial),
          };

          if (layer.kind === "webm") return <MotionWebmLayer key={layer.id} {...common} />;
          if (layer.kind === "gsap-scene") return <MotionGsapSceneLayer key={layer.id} {...common} />;
          if (layer.kind === "lottie") return <MotionLottieLayer key={layer.id} {...common} fps={timeline.fps} />;
          return null;
        })}
    </div>
  );
}

export function MotionPreview({
  timeline,
  autoPlay = true,
  scrubTimeMs,
  className = "",
  children,
  editing = false,
  frameAspect = false,
  selectedLayerId = null,
  onSelectLayer,
  onLayerPatch,
}: MotionPreviewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldRun = timeline.enabled && timeline.layers.some((l) => !l.hidden);
  const internal = useMotionPlayback(timeline.durationMs, autoPlay && scrubTimeMs === undefined && !editing);
  const timeMs = scrubTimeMs !== undefined ? scrubTimeMs : internal.timeMs;
  const aspectClass = motionAspectClass(timeline.aspectRatio);

  if (frameAspect) {
    return (
      <div
        ref={stageRef}
        className={`relative mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-champagne bg-white ${aspectClass} ${className}`}
      >
        <div className="absolute inset-0 overflow-y-auto">{children}</div>
        {shouldRun ? (
          <MotionOverlay
            timeline={timeline}
            timeMs={timeMs}
            editing={editing}
            selectedLayerId={selectedLayerId}
            onSelectLayer={onSelectLayer}
            onLayerPatch={onLayerPatch}
            stageRef={stageRef}
          />
        ) : null}
      </div>
    );
  }

  if (!shouldRun) {
    return children ? <div className={`relative ${className}`}>{children}</div> : null;
  }

  return (
    <div ref={stageRef} className={`relative ${className}`}>
      {children}
      <MotionOverlay
        timeline={timeline}
        timeMs={timeMs}
        editing={editing}
        selectedLayerId={selectedLayerId}
        onSelectLayer={onSelectLayer}
        onLayerPatch={onLayerPatch}
        stageRef={stageRef}
      />
    </div>
  );
}