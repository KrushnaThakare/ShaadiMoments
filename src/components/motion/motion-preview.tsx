"use client";

import { MotionLottieLayer } from "@/components/motion/motion-lottie-layer";
import type { InvitationMotionTimeline } from "@/lib/motion/motion-types";
import { useMotionPlayback } from "@/lib/motion/use-motion-playback";

interface MotionPreviewProps {
  timeline: InvitationMotionTimeline;
  /** Editor can control playback; public invite auto-plays when content is visible. */
  autoPlay?: boolean;
  /** Controlled scrub time (editor). When set, disables internal clock. */
  scrubTimeMs?: number;
  className?: string;
  children?: React.ReactNode;
}

export function MotionPreview({
  timeline,
  autoPlay = true,
  scrubTimeMs,
  className = "",
  children,
}: MotionPreviewProps) {
  const shouldRun = timeline.enabled && timeline.layers.some((l) => !l.hidden);
  const internal = useMotionPlayback(timeline.durationMs, autoPlay && scrubTimeMs === undefined);
  const timeMs = scrubTimeMs !== undefined ? scrubTimeMs : internal.timeMs;

  if (!shouldRun) {
    return children ? <div className={className}>{children}</div> : null;
  }

  const sorted = [...timeline.layers].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div className={`relative ${className}`}>
      {children}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {sorted.map((layer) =>
          layer.kind === "lottie" ? (
            <MotionLottieLayer key={layer.id} layer={layer} timeMs={timeMs} fps={timeline.fps} />
          ) : null,
        )}
      </div>
    </div>
  );
}