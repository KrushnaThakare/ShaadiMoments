"use client";

import type { MotionLayer } from "@/lib/motion/motion-types";
import { useCallback, useRef } from "react";

type DragMode = "move" | "resize-start" | "resize-end";

interface MotionTimelineTracksProps {
  durationMs: number;
  layers: MotionLayer[];
  selectedLayerId: string | null;
  onSelectLayer: (id: string) => void;
  onPatchLayer: (id: string, partial: Partial<MotionLayer>) => void;
}

const MIN_SPAN_MS = 250;

export function MotionTimelineTracks({
  durationMs,
  layers,
  selectedLayerId,
  onSelectLayer,
  onPatchLayer,
}: MotionTimelineTracksProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: string;
    mode: DragMode;
    startX: number;
    origStart: number;
    origEnd: number;
  } | null>(null);

  const pxToMs = useCallback(
    (dxPx: number) => {
      const width = trackRef.current?.getBoundingClientRect().width ?? 1;
      return (dxPx / width) * durationMs;
    },
    [durationMs],
  );

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dMs = pxToMs(e.clientX - drag.startX);

      if (drag.mode === "move") {
        let start = drag.origStart + dMs;
        let end = drag.origEnd + dMs;
        const span = drag.origEnd - drag.origStart;
        if (start < 0) {
          start = 0;
          end = span;
        }
        if (end > durationMs) {
          end = durationMs;
          start = durationMs - span;
        }
        onPatchLayer(drag.id, { startMs: Math.round(start), endMs: Math.round(end) });
        return;
      }

      if (drag.mode === "resize-start") {
        const start = Math.min(drag.origEnd - MIN_SPAN_MS, Math.max(0, drag.origStart + dMs));
        onPatchLayer(drag.id, { startMs: Math.round(start) });
        return;
      }

      const end = Math.max(drag.origStart + MIN_SPAN_MS, Math.min(durationMs, drag.origEnd + dMs));
      onPatchLayer(drag.id, { endMs: Math.round(end) });
    },
    [durationMs, onPatchLayer, pxToMs],
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
  }, [onPointerMove]);

  const beginDrag = useCallback(
    (id: string, mode: DragMode, e: React.PointerEvent) => {
      const layer = layers.find((l) => l.id === id);
      if (!layer || layer.locked) return;
      e.preventDefault();
      e.stopPropagation();
      onSelectLayer(id);
      dragRef.current = {
        id,
        mode,
        startX: e.clientX,
        origStart: layer.startMs,
        origEnd: layer.endMs,
      };
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", endDrag);
    },
    [endDrag, layers, onPointerMove, onSelectLayer],
  );

  if (durationMs <= 0) return null;

  return (
    <div className="space-y-1">
      <p className="text-[10px] text-muted">Drag bars to move timing · handles to trim</p>
      <div
        ref={trackRef}
        className="relative h-24 rounded-lg border border-champagne/50 bg-charcoal/10"
        role="presentation"
      >
        <div className="absolute inset-x-0 top-0 flex h-5 items-center border-b border-champagne/30 px-1 text-[9px] text-muted">
          <span>0s</span>
          <span className="ml-auto">{(durationMs / 1000).toFixed(1)}s</span>
        </div>
        {layers.map((layer, i) => {
          const left = (layer.startMs / durationMs) * 100;
          const width = ((layer.endMs - layer.startMs) / durationMs) * 100;
          const selected = selectedLayerId === layer.id;
          return (
            <div
              key={layer.id}
              className={`absolute top-6 flex h-14 items-stretch rounded-md border text-[10px] ${
                selected ? "border-burgundy ring-1 ring-burgundy/40" : "border-champagne/40"
              } ${layer.hidden ? "opacity-40" : "opacity-100"}`}
              style={{
                left: `${left}%`,
                width: `${Math.max(width, 2)}%`,
                zIndex: selected ? 20 : 10 + i,
              }}
            >
              <button
                type="button"
                aria-label="Trim start"
                className="w-2 shrink-0 cursor-ew-resize bg-burgundy/30 hover:bg-burgundy/50"
                onPointerDown={(e) => beginDrag(layer.id, "resize-start", e)}
              />
              <button
                type="button"
                className="flex flex-1 cursor-grab flex-col justify-center truncate bg-burgundy/15 px-1 text-left active:cursor-grabbing"
                onPointerDown={(e) => beginDrag(layer.id, "move", e)}
                onClick={() => onSelectLayer(layer.id)}
              >
                <span className="truncate font-medium">{layer.assetId}</span>
                <span className="text-[9px] text-muted">
                  {(layer.startMs / 1000).toFixed(1)}–{(layer.endMs / 1000).toFixed(1)}s
                </span>
              </button>
              <button
                type="button"
                aria-label="Trim end"
                className="w-2 shrink-0 cursor-ew-resize bg-burgundy/30 hover:bg-burgundy/50"
                onPointerDown={(e) => beginDrag(layer.id, "resize-end", e)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}