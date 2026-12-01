/** Phase 7 — invitation canvas layout (stored in Invitation.sections JSON). */

export const CANVAS_SECTION_VERSION = 1 as const;

export type CanvasBlockType = "text" | "image";

export interface CanvasBlockBase {
  id: string;
  type: CanvasBlockType;
  /** 0–100 % of stage width */
  x: number;
  /** 0–100 % of stage height */
  y: number;
  /** 0–100 % */
  width: number;
  zIndex: number;
  visible: boolean;
}

export interface CanvasTextBlock extends CanvasBlockBase {
  type: "text";
  content: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  color: string;
  align: "left" | "center" | "right";
  fontWeight: 400 | 500 | 600 | 700;
}

export interface CanvasImageBlock extends CanvasBlockBase {
  type: "image";
  url: string;
  height: number;
  objectFit: "cover" | "contain";
  borderRadius: number;
}

export type CanvasBlock = CanvasTextBlock | CanvasImageBlock;

export interface CanvasBackground {
  kind: "color";
  value: string;
}

export interface CanvasBackgroundImage {
  kind: "image";
  url: string;
  /** 0–1 dim overlay for text legibility */
  overlayOpacity: number;
}

export type CanvasBackgroundSpec = CanvasBackground | CanvasBackgroundImage;

export interface InvitationCanvasLayout {
  version: typeof CANVAS_SECTION_VERSION;
  /** Stage min height in px (mobile scales down) */
  stageHeight: number;
  background: CanvasBackgroundSpec;
  blocks: CanvasBlock[];
}

export function createBlockId(): string {
  return `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function defaultCanvasLayout(design: {
  backgroundColor: string;
  headingColor: string;
  headingFont: string;
  bodyFont: string;
}): InvitationCanvasLayout {
  return {
    version: CANVAS_SECTION_VERSION,
    stageHeight: 720,
    background: { kind: "color", value: design.backgroundColor },
    blocks: [
      {
        id: createBlockId(),
        type: "text",
        x: 10,
        y: 12,
        width: 80,
        zIndex: 1,
        visible: true,
        content: "You are invited",
        fontFamily: design.bodyFont,
        fontSize: 14,
        lineHeight: 1.4,
        letterSpacing: 0.12,
        color: design.headingColor,
        align: "center",
        fontWeight: 500,
      },
      {
        id: createBlockId(),
        type: "text",
        x: 8,
        y: 22,
        width: 84,
        zIndex: 2,
        visible: true,
        content: "Bride & Groom",
        fontFamily: design.headingFont,
        fontSize: 36,
        lineHeight: 1.15,
        letterSpacing: 0,
        color: design.headingColor,
        align: "center",
        fontWeight: 600,
      },
    ],
  };
}