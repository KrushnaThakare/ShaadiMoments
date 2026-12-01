import {
  CANVAS_SECTION_VERSION,
  type InvitationCanvasLayout,
} from "@/lib/invitation/canvas-types";
import { defaultInvitationDocument } from "@/lib/invitation/defaults";
import type { InvitationDesignTokens } from "@/lib/invitation/types";
import { defaultCanvasLayout } from "@/lib/invitation/canvas-types";

function clampPercent(n: number): number {
  return Math.min(100, Math.max(0, n));
}

function normalizeBlock(raw: unknown): InvitationCanvasLayout["blocks"][0] | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const id = typeof b.id === "string" ? b.id : null;
  const type = b.type;
  if (!id || (type !== "text" && type !== "image")) return null;

  const base = {
    id,
    type,
    x: clampPercent(Number(b.x) || 0),
    y: clampPercent(Number(b.y) || 0),
    width: clampPercent(Number(b.width) || 50),
    zIndex: Number(b.zIndex) || 1,
    visible: b.visible !== false,
  } as const;

  if (type === "text") {
    return {
      ...base,
      type: "text",
      content: String(b.content ?? ""),
      fontFamily: String(b.fontFamily ?? defaultInvitationDocument.design.bodyFont),
      fontSize: Math.min(96, Math.max(10, Number(b.fontSize) || 16)),
      lineHeight: Math.min(3, Math.max(1, Number(b.lineHeight) || 1.4)),
      letterSpacing: Number(b.letterSpacing) || 0,
      color: String(b.color ?? "#29231F"),
      align: (b.align === "left" || b.align === "right" ? b.align : "center") as "left" | "center" | "right",
      fontWeight:
        Number(b.fontWeight) === 500 || Number(b.fontWeight) === 600 || Number(b.fontWeight) === 700
          ? (Number(b.fontWeight) as 500 | 600 | 700)
          : 400,
    };
  }

  return {
    ...base,
    type: "image",
    url: String(b.url ?? ""),
    height: Math.min(600, Math.max(40, Number(b.height) || 160)),
    objectFit: b.objectFit === "contain" ? "contain" : "cover",
    borderRadius: Math.min(48, Math.max(0, Number(b.borderRadius) || 8)),
  };
}

export function canvasFromSections(
  sections: unknown,
  design?: InvitationDesignTokens,
): InvitationCanvasLayout | null {
  if (!sections || typeof sections !== "object") return null;

  let payload: Record<string, unknown>;
  if (Array.isArray(sections)) {
    const entry = sections.find(
      (s) => s && typeof s === "object" && (s as { version?: number }).version === CANVAS_SECTION_VERSION,
    );
    if (!entry || typeof entry !== "object") return null;
    payload = entry as Record<string, unknown>;
  } else {
    payload = sections as Record<string, unknown>;
  }

  if (payload.version !== CANVAS_SECTION_VERSION) return null;
  const blocks = Array.isArray(payload.blocks)
    ? payload.blocks.map(normalizeBlock).filter((b): b is NonNullable<typeof b> => b !== null)
    : [];

  const bg = payload.background;
  let background: InvitationCanvasLayout["background"] = {
    kind: "color",
    value: design?.backgroundColor ?? defaultInvitationDocument.design.backgroundColor,
  };
  if (bg && typeof bg === "object") {
    const g = bg as { kind?: string; value?: string; url?: string; overlayOpacity?: number };
    if (g.kind === "image" && g.url) {
      background = {
        kind: "image",
        url: g.url,
        overlayOpacity: Math.min(1, Math.max(0, Number(g.overlayOpacity) ?? 0.35)),
      };
    } else if (g.kind === "color" && g.value) {
      background = { kind: "color", value: g.value };
    }
  }

  return {
    version: CANVAS_SECTION_VERSION,
    stageHeight: Math.min(2000, Math.max(400, Number(payload.stageHeight) || 720)),
    background,
    blocks,
  };
}

export function sectionsFromCanvas(canvas: InvitationCanvasLayout): unknown[] {
  return [canvas];
}

export function canvasOrDefault(
  sections: unknown,
  design: InvitationDesignTokens,
): InvitationCanvasLayout {
  return canvasFromSections(sections, design) ?? defaultCanvasLayout(design);
}