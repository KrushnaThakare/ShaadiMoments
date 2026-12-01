"use client";

import { CanvasBlockView } from "@/components/canvas/canvas-block-view";
import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import { useCallback, useEffect, useRef, useState } from "react";

interface CanvasStageProps {
  layout: InvitationCanvasLayout;
  editing?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  onLayoutChange?: (layout: InvitationCanvasLayout) => void;
}

export function CanvasStage({
  layout,
  editing = false,
  selectedId,
  onSelect,
  onLayoutChange,
}: CanvasStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number } | null>(
    null,
  );
  const [liveLayout, setLiveLayout] = useState(layout);

  const displayLayout = editing ? liveLayout : layout;

  const onDragStart = useCallback(
    (id: string, e: React.PointerEvent) => {
      const block = liveLayout.blocks.find((b) => b.id === id);
      const stage = stageRef.current;
      if (!block || !stage) return;
      dragRef.current = { id, startX: e.clientX, startY: e.clientY, origX: block.x, origY: block.y };
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    },
    [liveLayout.blocks],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const drag = dragRef.current;
      const stage = stageRef.current;
      if (!drag || !stage) return;
      const rect = stage.getBoundingClientRect();
      const dx = ((e.clientX - drag.startX) / rect.width) * 100;
      const dy = ((e.clientY - drag.startY) / rect.height) * 100;
      const blocks = liveLayout.blocks.map((b) =>
        b.id === drag.id
          ? {
              ...b,
              x: Math.min(95, Math.max(0, drag.origX + dx)),
              y: Math.min(95, Math.max(0, drag.origY + dy)),
            }
          : b,
      );
      setLiveLayout((prev) => ({ ...prev, blocks }));
    },
    [liveLayout.blocks],
  );

  const onPointerUp = useCallback(() => {
    if (dragRef.current) {
      dragRef.current = null;
      onLayoutChange?.(liveLayout);
    }
  }, [liveLayout, onLayoutChange]);

  useEffect(() => {
    setLiveLayout(layout);
  }, [layout]);

  const bgStyle: React.CSSProperties =
    displayLayout.background.kind === "image"
      ? {
          backgroundImage: `linear-gradient(rgba(0,0,0,${displayLayout.background.overlayOpacity}), rgba(0,0,0,${displayLayout.background.overlayOpacity})), url(${displayLayout.background.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : { backgroundColor: displayLayout.background.value };

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden rounded-lg border border-champagne"
      style={{ ...bgStyle, minHeight: displayLayout.stageHeight }}
      onPointerMove={editing ? onPointerMove : undefined}
      onPointerUp={editing ? onPointerUp : undefined}
      onClick={editing ? () => onSelect?.(null) : undefined}
    >
      {displayLayout.blocks
        .slice()
        .sort((a, b) => a.zIndex - b.zIndex)
        .map((block) => (
          <CanvasBlockView
            key={block.id}
            block={block}
            editing={editing}
            selected={selectedId === block.id}
            onSelect={onSelect}
            onDragStart={onDragStart}
          />
        ))}
    </div>
  );
}