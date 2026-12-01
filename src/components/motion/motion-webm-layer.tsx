"use client";

import { MotionLayerFrame } from "@/components/motion/motion-layer-frame";
import { getMotionAssetById } from "@/lib/motion/asset-registry";
import type { MotionLayer } from "@/lib/motion/motion-types";
import { useEffect, useMemo, useRef } from "react";

interface MotionWebmLayerProps {
  layer: MotionLayer;
  timeMs: number;
  editing?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onLayerPatch?: (partial: Partial<MotionLayer>) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

export function MotionWebmLayer({
  layer,
  timeMs,
  editing = false,
  selected = false,
  onSelect,
  onLayerPatch,
  stageRef,
}: MotionWebmLayerProps) {
  const asset = getMotionAssetById(layer.assetId);
  const videoRef = useRef<HTMLVideoElement>(null);

  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  const showOnStage = !layer.hidden && (editing || inTime);
  const showVisual = showOnStage && (editing || inTime);

  const localSec = useMemo(() => {
    if (!inTime && editing) return 0;
    if (!inTime) return 0;
    return ((timeMs - layer.startMs) * layer.playbackSpeed) / 1000;
  }, [editing, inTime, layer.playbackSpeed, layer.startMs, timeMs]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showOnStage) return;

    const sync = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) {
        video.currentTime = localSec;
        return;
      }
      if (layer.loop) {
        video.currentTime = localSec % duration;
      } else {
        video.currentTime = Math.min(duration, localSec);
      }
    };

    if (video.readyState >= 1) sync();
    else video.addEventListener("loadedmetadata", sync, { once: true });

    return () => video.removeEventListener("loadedmetadata", sync);
  }, [layer.loop, localSec, showOnStage]);

  if (!asset?.src || asset.format !== "webm") return null;
  if (!showOnStage) return null;

  return (
    <MotionLayerFrame
      layer={layer}
      editing={editing}
      selected={selected}
      visible={showVisual}
      dimmed={editing && !inTime}
      onSelect={onSelect}
      onPatch={(p) => onLayerPatch?.(p)}
      stageRef={stageRef}
    >
      <video
        ref={videoRef}
        src={asset.src}
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-contain"
        aria-hidden
      />
    </MotionLayerFrame>
  );
}