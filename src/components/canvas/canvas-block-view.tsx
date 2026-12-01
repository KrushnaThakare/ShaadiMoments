"use client";

import { InviteImage } from "@/components/invitation/invite-image";
import { findFontByFamily, fontFamilyCss } from "@/lib/invitation/fonts";
import type { CanvasBlock } from "@/lib/invitation/canvas-types";

interface CanvasBlockViewProps {
  block: CanvasBlock;
  editing?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
  onDragStart?: (id: string, e: React.PointerEvent) => void;
}

export function CanvasBlockView({
  block,
  editing = false,
  selected = false,
  onSelect,
  onDragStart,
}: CanvasBlockViewProps) {
  if (!block.visible) return null;

  const style: React.CSSProperties = {
    position: "absolute",
    left: `${block.x}%`,
    top: `${block.y}%`,
    width: `${block.width}%`,
    zIndex: block.zIndex,
    cursor: editing ? "grab" : "default",
    outline: editing && selected ? "2px solid #6B2637" : undefined,
    outlineOffset: 2,
    touchAction: editing ? "none" : undefined,
  };

  const pointer = editing
    ? {
        onPointerDown: (e: React.PointerEvent) => {
          e.stopPropagation();
          onSelect?.(block.id);
          onDragStart?.(block.id, e);
        },
      }
    : {};

  if (block.type === "image") {
    if (!block.url) return null;
    return (
      <div
        {...pointer}
        style={{
          ...style,
          height: block.height,
          borderRadius: block.borderRadius,
          overflow: "hidden",
        }}
      >
        <InviteImage
          src={block.url}
          alt=""
          width={400}
          height={block.height}
          className={block.objectFit === "contain" ? "h-full w-full object-contain" : "h-full w-full object-cover"}
        />
      </div>
    );
  }

  const category = findFontByFamily(block.fontFamily)?.category ?? "serif";

  return (
    <div
      {...pointer}
      style={{
        ...style,
        fontFamily: fontFamilyCss(block.fontFamily, category),
        fontSize: block.fontSize,
        lineHeight: block.lineHeight,
        letterSpacing: `${block.letterSpacing}em`,
        color: block.color,
        textAlign: block.align,
        fontWeight: block.fontWeight,
        whiteSpace: "pre-wrap",
      }}
    >
      {block.content}
    </div>
  );
}