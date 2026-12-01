"use client";

import { getMotionAssetById } from "@/lib/motion/asset-registry";
import type { MotionLayer } from "@/lib/motion/motion-types";
import gsap from "gsap";
import { Lottie, type LottieHandle } from "lottie-react";
import { useEffect, useMemo, useRef } from "react";

interface MotionLottieLayerProps {
  layer: MotionLayer;
  timeMs: number;
  fps: number;
}

export function MotionLottieLayer({ layer, timeMs, fps }: MotionLottieLayerProps) {
  const asset = getMotionAssetById(layer.assetId);
  const lottieRef = useRef<LottieHandle>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  const active = !layer.hidden && timeMs >= layer.startMs && timeMs <= layer.endMs;

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    gsap.set(el, {
      opacity: active ? layer.opacity : 0,
      scale: layer.scale,
      rotation: layer.rotation,
      transformOrigin: "50% 50%",
    });
  }, [active, layer.opacity, layer.rotation, layer.scale]);

  const localMs = useMemo(() => {
    if (!active) return 0;
    return (timeMs - layer.startMs) * layer.playbackSpeed;
  }, [active, layer.playbackSpeed, layer.startMs, timeMs]);

  useEffect(() => {
    const handle = lottieRef.current;
    if (!handle || !active) return;
    const frame = (localMs / 1000) * fps;
    handle.seek({ frame });
  }, [active, fps, localMs]);

  if (!asset?.src || asset.format !== "lottie") return null;

  return (
    <div
      ref={shellRef}
      className="pointer-events-none absolute"
      style={{
        left: `${layer.x}%`,
        top: `${layer.y}%`,
        width: "28%",
        aspectRatio: "1",
        transform: "translate(-50%, -50%)",
        zIndex: layer.zIndex,
        visibility: active ? "visible" : "hidden",
      }}
      aria-hidden
    >
      <Lottie
        lottieRef={lottieRef}
        src={asset.src}
        loop={layer.loop}
        autoplay={false}
        className="h-full w-full"
      />
    </div>
  );
}