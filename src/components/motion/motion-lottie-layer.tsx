"use client";

import { getMotionAssetById } from "@/lib/motion/asset-registry";
import type { MotionLayer } from "@/lib/motion/motion-types";
import gsap from "gsap";
import { Lottie, type LottieHandle } from "lottie-react";
import { useCallback, useEffect, useMemo, useRef } from "react";

interface MotionLottieLayerProps {
  layer: MotionLayer;
  timeMs: number;
  fps: number;
  editing?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onPositionChange?: (x: number, y: number) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

export function MotionLottieLayer({
  layer,
  timeMs,
  fps,
  editing = false,
  selected = false,
  onSelect,
  onPositionChange,
  stageRef,
}: MotionLottieLayerProps) {
  const asset = getMotionAssetById(layer.assetId);
  const lottieRef = useRef<LottieHandle>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  const showOnStage = !layer.hidden && (editing || inTime);
  const showVisual = showOnStage && (editing || inTime);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const opacity = showVisual ? layer.opacity : editing ? layer.opacity * 0.35 : 0;
    gsap.set(el, {
      opacity,
      scale: layer.scale,
      rotation: layer.rotation,
      transformOrigin: "50% 50%",
    });
  }, [editing, layer.opacity, layer.rotation, layer.scale, showVisual]);

  const localMs = useMemo(() => {
    if (!inTime && !editing) return 0;
    if (!inTime && editing) return 0;
    return (timeMs - layer.startMs) * layer.playbackSpeed;
  }, [editing, inTime, layer.playbackSpeed, layer.startMs, timeMs]);

  useEffect(() => {
    const handle = lottieRef.current;
    if (!handle || !showOnStage) return;
    const frame = (localMs / 1000) * fps;
    handle.seek({ frame });
  }, [fps, localMs, showOnStage]);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const drag = dragRef.current;
      const stage = stageRef?.current;
      if (!drag || !stage) return;
      const rect = stage.getBoundingClientRect();
      const dx = ((e.clientX - drag.startX) / rect.width) * 100;
      const dy = ((e.clientY - drag.startY) / rect.height) * 100;
      onPositionChange?.(
        Math.min(95, Math.max(5, drag.origX + dx)),
        Math.min(95, Math.max(5, drag.origY + dy)),
      );
    },
    [onPositionChange, stageRef],
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
  }, [onPointerMove]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!editing || layer.locked) return;
      e.stopPropagation();
      onSelect?.();
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: layer.x,
        origY: layer.y,
      };
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", endDrag);
    },
    [editing, endDrag, layer.locked, layer.x, layer.y, onPointerMove, onSelect],
  );

  if (!asset?.src || asset.format !== "lottie") return null;
  if (!showOnStage) return null;

  return (
    <div
      ref={shellRef}
      role={editing ? "button" : undefined}
      tabIndex={editing ? 0 : undefined}
      onPointerDown={editing ? onPointerDown : undefined}
      onKeyDown={editing ? (e) => e.key === "Enter" && onSelect?.() : undefined}
      className={`absolute touch-none ${editing ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"} ${
        selected && editing ? "rounded-lg ring-2 ring-burgundy ring-offset-1 ring-offset-transparent" : ""
      }`}
      style={{
        left: `${layer.x}%`,
        top: `${layer.y}%`,
        width: "28%",
        aspectRatio: "1",
        transform: "translate(-50%, -50%)",
        zIndex: layer.zIndex,
      }}
      aria-hidden={!editing}
      aria-label={editing ? `Motion layer ${layer.assetId}` : undefined}
    >
      <Lottie lottieRef={lottieRef} src={asset.src} loop={layer.loop} autoplay={false} className="h-full w-full" />
    </div>
  );
}