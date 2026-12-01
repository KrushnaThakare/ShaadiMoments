"use client";

import type { MotionLayer } from "@/lib/motion/motion-types";
import gsap from "gsap";
import { useCallback, useEffect, useRef, type ReactNode } from "react";

type DragKind = "move" | "scale" | "rotate";

interface MotionLayerFrameProps {
  layer: MotionLayer;
  editing: boolean;
  selected: boolean;
  visible: boolean;
  dimmed?: boolean;
  onSelect?: () => void;
  onPatch?: (partial: Partial<Pick<MotionLayer, "x" | "y" | "scale" | "rotation">>) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

export function MotionLayerFrame({
  layer,
  editing,
  selected,
  visible,
  dimmed,
  onSelect,
  onPatch,
  stageRef,
  children,
}: MotionLayerFrameProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    kind: DragKind;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origScale: number;
    origRotation: number;
    startDist: number;
    startAngle: number;
  } | null>(null);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const opacity = visible ? layer.opacity : dimmed ? layer.opacity * 0.35 : 0;
    gsap.set(el, {
      opacity,
      scale: layer.scale,
      rotation: layer.rotation,
      transformOrigin: "50% 50%",
    });
  }, [dimmed, layer.opacity, layer.rotation, layer.scale, visible]);

  const layerCenterOnScreen = useCallback(() => {
    const shell = shellRef.current;
    const stage = stageRef?.current;
    if (!shell || !stage) return null;
    const shellRect = shell.getBoundingClientRect();
    return { cx: shellRect.left + shellRect.width / 2, cy: shellRect.top + shellRect.height / 2 };
  }, [stageRef]);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const drag = dragRef.current;
      const stage = stageRef?.current;
      if (!drag || !stage) return;

      if (drag.kind === "move") {
        const rect = stage.getBoundingClientRect();
        const dx = ((e.clientX - drag.startX) / rect.width) * 100;
        const dy = ((e.clientY - drag.startY) / rect.height) * 100;
        onPatch?.({
          x: Math.min(95, Math.max(5, drag.origX + dx)),
          y: Math.min(95, Math.max(5, drag.origY + dy)),
        });
        return;
      }

      const center = layerCenterOnScreen();
      if (!center) return;

      if (drag.kind === "scale") {
        const dist = Math.hypot(e.clientX - center.cx, e.clientY - center.cy);
        const ratio = dist / Math.max(1, drag.startDist);
        onPatch?.({ scale: Math.min(4, Math.max(0.2, drag.origScale * ratio)) });
        return;
      }

      const angle = (Math.atan2(e.clientY - center.cy, e.clientX - center.cx) * 180) / Math.PI;
      let delta = angle - drag.startAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      onPatch?.({ rotation: drag.origRotation + delta });
    },
    [layerCenterOnScreen, onPatch, stageRef],
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
  }, [onPointerMove]);

  const startDrag = useCallback(
    (kind: DragKind, e: React.PointerEvent) => {
      if (!editing || layer.locked) return;
      e.preventDefault();
      e.stopPropagation();
      onSelect?.();

      const center = layerCenterOnScreen();
      const base = {
        kind,
        startX: e.clientX,
        startY: e.clientY,
        origX: layer.x,
        origY: layer.y,
        origScale: layer.scale,
        origRotation: layer.rotation,
        startDist: center ? Math.hypot(e.clientX - center.cx, e.clientY - center.cy) : 80,
        startAngle: center
          ? (Math.atan2(e.clientY - center.cy, e.clientX - center.cx) * 180) / Math.PI
          : 0,
      };
      dragRef.current = base;
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", endDrag);
    },
    [
      editing,
      endDrag,
      layer.locked,
      layer.rotation,
      layer.scale,
      layer.x,
      layer.y,
      layerCenterOnScreen,
      onPointerMove,
      onSelect,
    ],
  );

  if (!visible && !dimmed) return null;

  return (
    <div
      className={`absolute touch-none ${editing ? "" : "pointer-events-none"}`}
      style={{
        left: `${layer.x}%`,
        top: `${layer.y}%`,
        width: "28%",
        aspectRatio: "1",
        transform: "translate(-50%, -50%)",
        zIndex: layer.zIndex,
        visibility: visible || dimmed ? "visible" : "hidden",
      }}
    >
      <div
        ref={shellRef}
        className={`relative h-full w-full ${editing ? "cursor-grab active:cursor-grabbing" : ""} ${
          selected && editing ? "rounded-lg ring-2 ring-burgundy ring-offset-1 ring-offset-transparent" : ""
        }`}
        role={editing ? "button" : undefined}
        tabIndex={editing ? 0 : undefined}
        onPointerDown={editing ? (e) => startDrag("move", e) : undefined}
        onKeyDown={editing ? (e) => e.key === "Enter" && onSelect?.() : undefined}
        aria-label={editing ? `Motion layer ${layer.assetId}` : undefined}
      >
        {children}
      </div>
      {selected && editing && !layer.locked ? (
        <>
          <button
            type="button"
            aria-label="Rotate layer"
            className="absolute left-1/2 top-0 z-10 h-4 w-4 -translate-x-1/2 -translate-y-[140%] cursor-grab rounded-full border-2 border-burgundy bg-white shadow"
            onPointerDown={(e) => startDrag("rotate", e)}
          />
          <button
            type="button"
            aria-label="Scale layer"
            className="absolute bottom-0 right-0 z-10 h-4 w-4 translate-x-1/2 translate-y-1/2 cursor-nwse-resize rounded-full border-2 border-gold bg-white shadow"
            onPointerDown={(e) => startDrag("scale", e)}
          />
        </>
      ) : null}
    </div>
  );
}