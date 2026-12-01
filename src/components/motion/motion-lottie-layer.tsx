"use client";

import { MotionLayerFrame } from "@/components/motion/motion-layer-frame";
import { getMotionAssetById } from "@/lib/motion/asset-registry";
import type { MotionLayer } from "@/lib/motion/motion-types";
import { Lottie, type LottieHandle } from "lottie-react";
import { useEffect, useMemo, useRef } from "react";

interface MotionLottieLayerProps {
  layer: MotionLayer;
  timeMs: number;
  fps: number;
  editing?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onLayerPatch?: (partial: Partial<MotionLayer>) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
}

export function MotionLottieLayer({
  layer,
  timeMs,
  fps,
  editing = false,
  selected = false,
  onSelect,
  onLayerPatch,
  stageRef,
}: MotionLottieLayerProps) {
  const asset = getMotionAssetById(layer.assetId);
  const lottieRef = useRef<LottieHandle>(null);

  const inTime = timeMs >= layer.startMs && timeMs <= layer.endMs;
  const showOnStage = !layer.hidden && (editing || inTime);
  const showVisual = showOnStage && (editing || inTime);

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

  if (!asset?.src || asset.format !== "lottie") return null;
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
      <Lottie lottieRef={lottieRef} src={asset.src} loop={layer.loop} autoplay={false} className="h-full w-full" />
    </MotionLayerFrame>
  );
}