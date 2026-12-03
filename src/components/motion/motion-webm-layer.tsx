"use client";

import { getMotionAssetById, isVideoOverlayFormat, type MotionAssetEntry } from "@/lib/motion/asset-registry";
import type { MotionLayer } from "@/lib/motion/motion-types";
import gsap from "gsap";
import { useCallback, useEffect, useMemo, useRef } from "react";

interface MotionWebmLayerProps {
  layer: MotionLayer;
  timeMs: number;
  customMotionAssets?: MotionAssetEntry[];
  editing?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onPositionChange?: (x: number, y: number) => void;
  onLayerPatch?: (partial: Partial<MotionLayer>) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

export function MotionWebmLayer({
  layer,
  timeMs,
  editing = false,
  selected = false,
  onSelect,
  onPositionChange,
  onLayerPatch,
  stageRef,
  customMotionAssets = [],
}: MotionWebmLayerProps) {
  const asset = getMotionAssetById(layer.assetId, customMotionAssets);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  const showOnStage = !layer.hidden && (editing || inTime);
  const showVisual = showOnStage && (editing || inTime);
  const isFullBleed = Boolean(
    asset?.id && /vignette|film-grain|bg-amber|curtain-reveal|transition-flash/.test(asset.id),
  );
  const blendScreen = Boolean(
    asset?.blendMode === "screen" ||
      (asset?.format === "mp4" && !isFullBleed) ||
      (asset?.id &&
        !isFullBleed &&
        /bokeh|glitter|romantic|rose|butterfly|celebration|flare|leak|streak|transition-light|custom-|upload-/.test(
          asset.id,
        )),
  );

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const opacity = showVisual ? layer.opacity : editing ? layer.opacity * 0.35 : 0;
    gsap.set(el, {
      opacity,
      scale: isFullBleed ? 1 : layer.scale,
      rotation: isFullBleed ? 0 : layer.rotation,
      transformOrigin: "50% 50%",
    });
  }, [editing, isFullBleed, layer.opacity, layer.rotation, layer.scale, showVisual]);

  const localSec = useMemo(() => {
    if (!inTime && editing) return 0;
    if (!inTime) return 0;
    return ((timeMs - layer.startMs) * layer.playbackSpeed) / 1000;
  }, [editing, inTime, layer.playbackSpeed, layer.startMs, timeMs]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showOnStage) return;
    const sync = () => {
      const d = video.duration;
      if (!Number.isFinite(d) || d <= 0) {
        video.currentTime = localSec;
        return;
      }
      video.currentTime = layer.loop ? localSec % d : Math.min(d, localSec);
    };
    if (video.readyState >= 1) sync();
    else video.addEventListener("loadedmetadata", sync, { once: true });
  }, [layer.loop, localSec, showOnStage]);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const drag = dragRef.current;
      const stage = stageRef?.current;
      if (!drag || !stage) return;
      const rect = stage.getBoundingClientRect();
      const dx = ((e.clientX - drag.startX) / rect.width) * 100;
      const dy = ((e.clientY - drag.startY) / rect.height) * 100;
      const x = Math.min(95, Math.max(5, drag.origX + dx));
      const y = Math.min(95, Math.max(5, drag.origY + dy));
      onPositionChange?.(x, y);
      onLayerPatch?.({ x, y });
    },
    [onLayerPatch, onPositionChange, stageRef],
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
  }, [onPointerMove]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!editing || layer.locked || isFullBleed) return;
      e.stopPropagation();
      onSelect?.();
      dragRef.current = { startX: e.clientX, startY: e.clientY, origX: layer.x, origY: layer.y };
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", endDrag);
    },
    [editing, endDrag, isFullBleed, layer.locked, layer.x, layer.y, onPointerMove, onSelect],
  );

  if (!asset?.src || !isVideoOverlayFormat(asset.format)) return null;
  if (!showOnStage) return null;

  return (
    <div
      ref={shellRef}
      className={`absolute touch-none ${isFullBleed ? "inset-0 !h-full !w-full" : ""} ${
        editing && !isFullBleed ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
      } ${selected && editing ? "ring-2 ring-burgundy ring-offset-1" : ""}`}
      onPointerDown={editing ? onPointerDown : undefined}
      aria-hidden
      style={{
        ...(isFullBleed
          ? { zIndex: layer.zIndex }
          : {
              left: `${layer.x}%`,
              top: `${layer.y}%`,
              width: "88%",
              height: "88%",
              transform: "translate(-50%, -50%)",
              zIndex: layer.zIndex,
            }),
        mixBlendMode: blendScreen ? "screen" : "normal",
      }}
    >
      <video
        ref={videoRef}
        src={asset.src}
        muted
        playsInline
        preload="auto"
        className={`h-full w-full bg-transparent ${isFullBleed ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
}
