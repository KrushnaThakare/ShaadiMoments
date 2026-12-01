"use client";

import type { MotionLayer } from "@/lib/motion/motion-types";
import gsap from "gsap";
import { useEffect, useRef } from "react";

interface MotionGsapSceneLayerProps {
  layer: MotionLayer;
  timeMs: number;
  editing?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onLayerPatch?: (partial: Partial<MotionLayer>) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

function sceneOpacity(layer: MotionLayer, timeMs: number, editing: boolean): number {
  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  if (!inTime && !editing) return 0;
  return layer.opacity * (inTime ? 1 : 0.35);
}

export function MotionGsapSceneLayer(props: MotionGsapSceneLayerProps) {
  const { layer, timeMs, editing, selected } = props;
  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  const showOnStage = !layer.hidden && (editing || inTime);
  const innerRef = useRef<HTMLDivElement>(null);
  const localT = Math.max(0, (timeMs - layer.startMs) / 1000) * layer.playbackSpeed;

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const o = sceneOpacity(layer, timeMs, editing ?? false);
    if (layer.assetId === "vignette-breathe") {
      const pulse = 0.85 + 0.15 * Math.sin(localT * 1.2);
      gsap.set(el, { opacity: o * pulse });
    } else if (layer.assetId === "frame-ornate-gold") {
      gsap.set(el, { opacity: o });
    } else if (layer.assetId === "typography-shimmer-band") {
      gsap.set(el, { opacity: o, x: `${-20 + (localT % 3) * 40}%` });
    } else if (layer.assetId === "wedding-rings-line-art") {
      gsap.set(el, { opacity: o, rotation: 2 * Math.sin(localT) });
    }
  }, [editing, layer, localT, timeMs]);

  if (!showOnStage) return null;

  const content = (() => {
    switch (layer.assetId) {
      case "frame-ornate-gold":
        return <OrnateGoldFrame />;
      case "vignette-breathe":
        return <VignetteOverlay />;
      case "typography-shimmer-band":
        return <ShimmerBand />;
      case "wedding-rings-line-art":
        return <RingsLineArt />;
      default:
        return null;
    }
  })();

  if (!content) return null;

  const fullBleed = layer.assetId === "vignette-breathe" || layer.assetId === "frame-ornate-gold";

  return (
    <div
      className={`pointer-events-none absolute ${fullBleed ? "inset-0" : ""} ${
        selected && editing ? "ring-2 ring-burgundy" : ""
      }`}
      style={
        fullBleed
          ? { zIndex: layer.zIndex }
          : {
              left: `${layer.x}%`,
              top: `${layer.y}%`,
              width: "85%",
              height: "85%",
              transform: "translate(-50%, -50%)",
              zIndex: layer.zIndex,
            }
      }
    >
      <div ref={innerRef} className="pointer-events-none h-full w-full">
        {content}
      </div>
    </div>
  );
}

function OrnateGoldFrame() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <rect x="8" y="8" width="184" height="184" fill="none" stroke="#B28B58" strokeWidth="1.2" opacity="0.9" />
      <rect x="14" y="14" width="172" height="172" fill="none" stroke="#D4AF37" strokeWidth="0.6" opacity="0.6" />
      <path
        d="M8 8 L28 8 L8 28 M192 8 L172 8 L192 28 M8 192 L28 192 L8 172 M192 192 L172 192 L192 172"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="2"
      />
    </svg>
  );
}

function VignetteOverlay() {
  return (
    <div
      className="h-full w-full"
      style={{
        background:
          "radial-gradient(ellipse at center, transparent 40%, rgba(20,12,10,0.55) 100%)",
      }}
    />
  );
}

function ShimmerBand() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-y-[45%] h-[10%] w-[60%] blur-md"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,230,180,0.5), transparent)",
        }}
      />
    </div>
  );
}

function RingsLineArt() {
  return (
    <svg viewBox="0 0 200 120" className="mx-auto h-full w-[90%]" aria-hidden>
      <circle cx="78" cy="60" r="28" fill="none" stroke="#B28B58" strokeWidth="2" />
      <circle cx="122" cy="60" r="28" fill="none" stroke="#B28B58" strokeWidth="2" />
      <path d="M78 88 Q100 70 122 88" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}