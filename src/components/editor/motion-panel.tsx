"use client";

import { MotionAssetBrowser } from "@/components/editor/motion-asset-browser";
import { MotionTimelineTracks } from "@/components/editor/motion-timeline-tracks";
import { Button } from "@/components/ui/button";
import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import { downloadBlob, exportReelsPreviewWebm } from "@/lib/motion/reels-export";
import type { MotionAspectRatio } from "@/lib/motion/motion-types";
import { newMotionLayer, type InvitationMotionTimeline, type MotionLayer } from "@/lib/motion/motion-types";
import { useRef, useState, type RefObject } from "react";

interface MotionPanelProps {
  invitationId: string;
  timeline: InvitationMotionTimeline;
  motionUploads: MotionAssetEntry[];
  onMotionUploadsChange: (assets: MotionAssetEntry[]) => void;
  onChange: (timeline: InvitationMotionTimeline) => void;
  playbackTimeMs: number;
  onPlaybackTimeChange: (ms: number) => void;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  selectedLayerId: string | null;
  onSelectLayer: (id: string | null) => void;
  previewStageRef: RefObject<HTMLDivElement | null>;
}

export function MotionPanel({
  invitationId,
  timeline,
  motionUploads,
  onMotionUploadsChange,
  onChange,
  playbackTimeMs,
  onPlaybackTimeChange,
  playing,
  onPlayingChange,
  selectedLayerId,
  onSelectLayer,
  previewStageRef,
}: MotionPanelProps) {
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [uploadingMotion, setUploadingMotion] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const exportFps = useRef(24);
  function patchLayer(id: string, partial: Partial<MotionLayer>) {
    onChange({
      ...timeline,
      layers: timeline.layers.map((l) => (l.id === id ? { ...l, ...partial } : l)),
    });
  }

  function removeLayer(id: string) {
    onChange({ ...timeline, layers: timeline.layers.filter((l) => l.id !== id) });
  }

  function duplicateLayer(id: string) {
    const source = timeline.layers.find((l) => l.id === id);
    if (!source) return;
    const copy = { ...source, id: crypto.randomUUID(), startMs: source.endMs, endMs: source.endMs + 3000 };
    onChange({ ...timeline, layers: [...timeline.layers, copy] });
  }

  async function onMotionVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMotion(true);
    setUploadError(null);
    const fd = new FormData();
    fd.set("file", file);
    fd.set("kind", "motion");
    const res = await fetch(`/api/invitations/${invitationId}/media`, { method: "POST", body: fd });
    setUploadingMotion(false);
    e.target.value = "";
    const data = (await res.json()) as {
      error?: string;
      warning?: string;
      media?: { id: string; url: string };
      storage?: string;
    };
    if (!res.ok) {
      setUploadError(data.error ?? "Upload failed");
      return;
    }
    if (data.warning) setUploadError(data.warning);
    if (!data.media?.url) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    const format: MotionAssetEntry["format"] = ext === "webm" || file.type === "video/webm" ? "webm" : "mp4";
    const entry: MotionAssetEntry = {
      id: `upload-${data.media.id}`,
      name: file.name.replace(/\.[^.]+$/, ""),
      categoryId: "my-uploads",
      format,
      src: data.media.url,
      durationMs: 8000,
      hasAlpha: false,
      license: "Uploaded by you",
      status: "ready",
      blendMode: "screen",
    };
    onMotionUploadsChange([...motionUploads, entry]);
  }

  function onAddAsset(asset: MotionAssetEntry) {
    const kind =
      asset.format === "lottie"
        ? "lottie"
        : asset.format === "webm"
          ? "webm"
          : asset.format === "mp4"
            ? "mp4"
            : asset.format === "gsap-preset"
              ? "gsap-scene"
              : "webm";
    const layer = newMotionLayer(asset.id, kind);
    layer.endMs = asset.durationMs ?? 5000;
    onChange({
      ...timeline,
      enabled: true,
      aspectRatio: timeline.aspectRatio || "9:16",
      layers: [...timeline.layers, layer],
    });
    onSelectLayer(layer.id);
    onPlayingChange(false);
  }

  async function onExportReels() {
    const stage = previewStageRef.current;
    if (!stage || timeline.layers.length === 0) {
      setExportError("Add at least one motion layer and use Reels 9:16 preview.");
      return;
    }
    setExportError(null);
    setExporting(true);
    setExportProgress("0%");
    onPlayingChange(false);

    try {
      const blob = await exportReelsPreviewWebm({
        stageEl: stage,
        durationMs: timeline.durationMs,
        fps: exportFps.current,
        setTimeMs: (ms) => onPlaybackTimeChange(ms),
        onProgress: ({ frame, totalFrames }) => {
          setExportProgress(`${Math.round((frame / totalFrames) * 100)}%`);
        },
      });
      downloadBlob(blob, `shaadi-reels-${timeline.aspectRatio.replace(":", "x")}.webm`);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
      setExportProgress(null);
    }
  }

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={timeline.enabled}
          onChange={(e) => onChange({ ...timeline, enabled: e.target.checked })}
        />
        Enable motion overlay on invite
      </label>

      <div className="space-y-2 rounded-lg border border-champagne/40 bg-charcoal/5 p-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted">Timeline</span>
          <button
            type="button"
            className="text-xs text-burgundy underline"
            onClick={() => onPlayingChange(!playing)}
          >
            {playing ? "Pause" : "Play"} preview
          </button>
        </div>
        <input
          type="range"
          min={0}
          max={timeline.durationMs}
          value={playbackTimeMs}
          onChange={(e) => {
            onPlayingChange(false);
            onPlaybackTimeChange(Number(e.target.value));
          }}
          className="w-full"
          aria-label="Scrub timeline"
        />
        <p className="text-[10px] text-muted">
          {(playbackTimeMs / 1000).toFixed(1)}s / {(timeline.durationMs / 1000).toFixed(1)}s ·{" "}
          {timeline.layers.length} layer{timeline.layers.length === 1 ? "" : "s"}
        </p>
        <label className="block text-xs text-muted">
          Format (primary: vertical Reels)
          <select
            value={timeline.aspectRatio}
            onChange={(e) =>
              onChange({ ...timeline, aspectRatio: e.target.value as MotionAspectRatio })
            }
            className="mt-1 w-full rounded border border-champagne px-2 py-1.5 text-sm"
          >
            <option value="9:16">9:16 Story / Reels / WhatsApp status</option>
            <option value="1:1">1:1 Square</option>
            <option value="16:9">16:9 Landscape</option>
          </select>
        </label>
        {timeline.layers.length > 0 ? (
          <MotionTimelineTracks
            durationMs={timeline.durationMs}
            layers={timeline.layers}
            selectedLayerId={selectedLayerId}
            onSelectLayer={(id) => onSelectLayer(id)}
            onPatchLayer={patchLayer}
          />
        ) : null}
        <label className="block text-xs text-muted">
          Composition length (ms)
          <input
            type="number"
            min={1000}
            max={120000}
            step={500}
            value={timeline.durationMs}
            onChange={(e) => onChange({ ...timeline, durationMs: Number(e.target.value) || 8000 })}
            className="mt-1 w-full rounded border border-champagne px-2 py-1 text-sm"
          />
        </label>
      </div>

      <div className="rounded-lg border border-champagne/40 bg-burgundy/5 p-3">
        <p className="text-xs font-semibold text-burgundy">Export (M9 preview)</p>
        <p className="mt-1 text-[10px] text-muted">
          Records the current Reels frame (invite + motion layers) to WebM. Use **Reels 9:16** preview
          for best results; keep composition under 15s for faster export.
        </p>
        <Button
          type="button"
          size="sm"
          className="mt-2"
          disabled={exporting || timeline.layers.length === 0}
          onClick={() => void onExportReels()}
        >
          {exporting ? `Exporting ${exportProgress ?? ""}…` : "Download Reels WebM"}
        </Button>
        {exportError ? <p className="mt-2 text-xs text-red-800">{exportError}</p> : null}
      </div>

      <div className="rounded-lg border border-dashed border-burgundy/40 p-3">
        <p className="text-xs font-medium text-burgundy">Your MP4 / WebM uploads</p>
        <p className="mt-1 text-[10px] text-muted">
          Petals, curtains, etc. Overlays on black use screen blend. Save after upload, then Add to timeline from
          <strong> My uploads</strong>.
        </p>
        <input
          type="file"
          accept="video/mp4,video/webm,.mp4,.webm"
          disabled={uploadingMotion}
          onChange={(ev) => void onMotionVideoUpload(ev)}
          className="mt-2 text-xs"
        />
        {uploadingMotion ? <p className="text-[10px] text-muted">Uploading…</p> : null}
        {uploadError ? <p className="text-[10px] text-burgundy">{uploadError}</p> : null}
      </div>

      <MotionAssetBrowser customAssets={motionUploads} onAdd={onAddAsset} />

      {timeline.layers.length > 0 ? (
        <MotionLayerList
          layers={timeline.layers}
          selectedLayerId={selectedLayerId}
          onSelectLayer={onSelectLayer}
          onPatch={patchLayer}
          onRemove={removeLayer}
          onDuplicate={duplicateLayer}
        />
      ) : (
        <p className="text-xs text-muted">Add a motion asset above to create your first timeline layer.</p>
      )}
    </div>
  );
}

function MotionLayerList(props: {
  layers: MotionLayer[];
  selectedLayerId: string | null;
  onSelectLayer: (id: string | null) => void;
  onPatch: (id: string, partial: Partial<MotionLayer>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-burgundy">
        Layers — drag to move; top knob rotate; corner scale
      </p>
      {props.layers.map((layer, index) => (
        <MotionLayerEditor key={layer.id} layer={layer} index={index} {...props} />
      ))}
    </div>
  );
}

function MotionLayerEditor(props: {
  layer: MotionLayer;
  index: number;
  selectedLayerId: string | null;
  onSelectLayer: (id: string | null) => void;
  onPatch: (id: string, partial: Partial<MotionLayer>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const { layer } = props;
  const selected = props.selectedLayerId === layer.id;
  return (
    <details
      className={`rounded-lg border p-2 text-sm ${selected ? "border-burgundy bg-burgundy/5" : "border-champagne/50"}`}
      open={selected || props.index === 0}
    >
      <summary
        className="cursor-pointer text-xs font-medium"
        onClick={() => props.onSelectLayer(layer.id)}
      >
        Layer {props.index + 1} · {layer.assetId}
        {layer.hidden ? " (hidden)" : ""}
      </summary>
      <div className="mt-2 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <label className="text-[10px]">
            Start (ms)
            <input
              type="number"
              value={layer.startMs}
              onChange={(e) => props.onPatch(layer.id, { startMs: Number(e.target.value) || 0 })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
          <label className="text-[10px]">
            End (ms)
            <input
              type="number"
              value={layer.endMs}
              onChange={(e) => props.onPatch(layer.id, { endMs: Number(e.target.value) || 0 })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
          <label className="text-[10px]">
            X %
            <input
              type="number"
              value={layer.x}
              onChange={(e) => props.onPatch(layer.id, { x: Number(e.target.value) })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
          <label className="text-[10px]">
            Y %
            <input
              type="number"
              value={layer.y}
              onChange={(e) => props.onPatch(layer.id, { y: Number(e.target.value) })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
          <label className="text-[10px]">
            Scale
            <input
              type="number"
              step={0.1}
              value={layer.scale}
              onChange={(e) => props.onPatch(layer.id, { scale: Number(e.target.value) })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
          <label className="text-[10px]">
            Opacity
            <input
              type="number"
              step={0.05}
              min={0}
              max={1}
              value={layer.opacity}
              onChange={(e) => props.onPatch(layer.id, { opacity: Number(e.target.value) })}
              className="w-full rounded border px-1 py-0.5 text-xs"
            />
          </label>
        </div>
        <label className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={layer.loop}
            onChange={(e) => props.onPatch(layer.id, { loop: e.target.checked })}
          />
          Loop
        </label>
        <label className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={layer.hidden}
            onChange={(e) => props.onPatch(layer.id, { hidden: e.target.checked })}
          />
          Hide layer
        </label>
        <label className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={layer.locked}
            onChange={(e) => props.onPatch(layer.id, { locked: e.target.checked })}
          />
          Lock (disable drag)
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            className="text-[11px] text-burgundy underline"
            onClick={() => props.onDuplicate(layer.id)}
          >
            Duplicate
          </button>
          <button
            type="button"
            className="text-[11px] text-red-800 underline"
            onClick={() => props.onRemove(layer.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </details>
  );
}