"use client";

import { FontFamilySelect } from "@/components/editor/font-family-select";
import type {
  CanvasBlock,
  CanvasTextBlock,
  InvitationCanvasLayout,
} from "@/lib/invitation/canvas-types";
import { createBlockId } from "@/lib/invitation/canvas-types";
import type { InvitationDesignTokens } from "@/lib/invitation/types";

interface CanvasPanelProps {
  layout: InvitationCanvasLayout;
  design: InvitationDesignTokens;
  invitationId: string;
  selectedId: string | null;
  onChange: (layout: InvitationCanvasLayout) => void;
  onSelect: (id: string | null) => void;
}

export function CanvasPanel({
  layout,
  design,
  invitationId,
  selectedId,
  onChange,
  onSelect,
}: CanvasPanelProps) {
  const selected = layout.blocks.find((b) => b.id === selectedId);

  function patchBlock(id: string, patch: Partial<CanvasBlock>) {
    onChange({
      ...layout,
      blocks: layout.blocks.map((b) => (b.id === id ? ({ ...b, ...patch } as CanvasBlock) : b)),
    });
  }

  function addTextBlock() {
    const block: CanvasTextBlock = {
      id: createBlockId(),
      type: "text",
      x: 12,
      y: 40,
      width: 76,
      zIndex: layout.blocks.length + 1,
      visible: true,
      content: "New text",
      fontFamily: design.headingFont,
      fontSize: 20,
      lineHeight: 1.35,
      letterSpacing: 0,
      color: design.headingColor,
      align: "center",
      fontWeight: 500,
    };
    onChange({ ...layout, blocks: [...layout.blocks, block] });
    onSelect(block.id);
  }

  async function addImageFromUpload(file: File) {
    const fd = new FormData();
    fd.set("file", file);
    fd.set("kind", "photo");
    const res = await fetch(`/api/invitations/${invitationId}/media`, { method: "POST", body: fd });
    if (!res.ok) return;
    const data = (await res.json()) as { media: { url: string } };
    const block: CanvasBlock = {
      id: createBlockId(),
      type: "image",
      x: 20,
      y: 50,
      width: 60,
      zIndex: layout.blocks.length + 1,
      visible: true,
      url: data.media.url,
      height: 180,
      objectFit: "cover",
      borderRadius: 12,
    };
    onChange({ ...layout, blocks: [...layout.blocks, block] });
    onSelect(block.id);
  }

  function removeSelected() {
    if (!selectedId) return;
    onChange({ ...layout, blocks: layout.blocks.filter((b) => b.id !== selectedId) });
    onSelect(null);
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted">
        Drag blocks on the canvas preview (center). Select a block to edit typography and colors.
      </p>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={addTextBlock} className="rounded-lg border border-champagne px-3 py-1.5 text-xs">
          + Text
        </button>
        <label className="cursor-pointer rounded-lg border border-champagne px-3 py-1.5 text-xs">
          + Image
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void addImageFromUpload(f);
              e.target.value = "";
            }}
          />
        </label>
        <button
          type="button"
          disabled={!selectedId}
          onClick={removeSelected}
          className="rounded-lg border border-burgundy/40 px-3 py-1.5 text-xs text-burgundy disabled:opacity-40"
        >
          Remove selected
        </button>
      </div>

      <label className="block text-xs">
        Stage height (px)
        <input
          type="number"
          min={400}
          max={1600}
          value={layout.stageHeight}
          onChange={(e) => onChange({ ...layout, stageHeight: Number(e.target.value) || 720 })}
          className="mt-1 w-full rounded-lg border border-champagne px-2 py-1 text-sm"
        />
      </label>

      <label className="block text-xs">
        Background color
        <input
          type="color"
          value={layout.background.kind === "color" ? layout.background.value : design.backgroundColor}
          onChange={(e) =>
            onChange({ ...layout, background: { kind: "color", value: e.target.value } })
          }
          className="mt-1 h-9 w-full cursor-pointer rounded border border-champagne"
        />
      </label>

      <label className="block text-xs">
        Background image URL
        <input
          value={layout.background.kind === "image" ? layout.background.url : ""}
          onChange={(e) => {
            const url = e.target.value.trim();
            if (!url) {
              onChange({ ...layout, background: { kind: "color", value: design.backgroundColor } });
            } else {
              onChange({
                ...layout,
                background: { kind: "image", url, overlayOpacity: 0.35 },
              });
            }
          }}
          placeholder="https://… or upload in Media"
          className="mt-1 w-full rounded-lg border border-champagne px-2 py-1 text-sm"
        />
      </label>

      {selected?.type === "text" ? (
        <div className="space-y-2 border-t border-champagne pt-3">
          <p className="text-xs font-semibold text-burgundy">Text block</p>
          <textarea
            value={selected.content}
            onChange={(e) => patchBlock(selected.id, { content: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-champagne px-2 py-1 text-sm"
          />
          <FontFamilySelect
            label="Font"
            value={selected.fontFamily}
            onChange={(v) => patchBlock(selected.id, { fontFamily: v })}
          />
          <label className="flex justify-between text-xs">
            Size (px)
            <input
              type="number"
              min={10}
              max={96}
              value={selected.fontSize}
              onChange={(e) => patchBlock(selected.id, { fontSize: Number(e.target.value) })}
              className="w-20 rounded border border-champagne px-1"
            />
          </label>
          <label className="flex justify-between text-xs">
            Line height
            <input
              type="number"
              step={0.05}
              min={1}
              max={2.5}
              value={selected.lineHeight}
              onChange={(e) => patchBlock(selected.id, { lineHeight: Number(e.target.value) })}
              className="w-20 rounded border border-champagne px-1"
            />
          </label>
          <label className="flex justify-between text-xs">
            Letter spacing (em)
            <input
              type="number"
              step={0.02}
              value={selected.letterSpacing}
              onChange={(e) => patchBlock(selected.id, { letterSpacing: Number(e.target.value) })}
              className="w-20 rounded border border-champagne px-1"
            />
          </label>
          <label className="flex items-center justify-between text-xs">
            Color
            <input
              type="color"
              value={selected.color}
              onChange={(e) => patchBlock(selected.id, { color: e.target.value })}
              className="h-8 w-12 cursor-pointer rounded border border-champagne"
            />
          </label>
          <select
            value={selected.align}
            onChange={(e) =>
              patchBlock(selected.id, { align: e.target.value as CanvasTextBlock["align"] })
            }
            className="w-full rounded-lg border border-champagne px-2 py-1 text-sm"
          >
            <option value="left">Align left</option>
            <option value="center">Align center</option>
            <option value="right">Align right</option>
          </select>
          <label className="block text-xs">
            Layer (z-index)
            <input
              type="number"
              value={selected.zIndex}
              onChange={(e) => patchBlock(selected.id, { zIndex: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-champagne px-2 py-1 text-sm"
            />
          </label>
        </div>
      ) : null}

      {selected?.type === "image" ? (
        <div className="space-y-2 border-t border-champagne pt-3">
          <p className="text-xs font-semibold text-burgundy">Image block</p>
          <label className="block text-xs">
            Height (px)
            <input
              type="number"
              value={selected.height}
              onChange={(e) => patchBlock(selected.id, { height: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-champagne px-2 py-1 text-sm"
            />
          </label>
          <label className="block text-xs">
            Width %
            <input
              type="number"
              value={selected.width}
              onChange={(e) => patchBlock(selected.id, { width: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-champagne px-2 py-1 text-sm"
            />
          </label>
        </div>
      ) : null}

      <p className="text-[10px] text-muted">
        Tip: enable Canvas layout in the Layout panel. Events, gallery, and RSVP still appear below the canvas on the
        live invite.
      </p>
    </div>
  );
}
