"use client";

import { MotionAssetBrowser } from "@/components/editor/motion-asset-browser";
import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import { newMotionLayer, type InvitationMotionTimeline, type MotionLayer } from "@/lib/motion/motion-types";

interface MotionPanelProps {
  timeline: InvitationMotionTimeline;
  onChange: (timeline: InvitationMotionTimeline) => void;
  playbackTimeMs: number;
  onPlaybackTimeChange: (ms: number) => void;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
}

export function MotionPanel({
  timeline,
  onChange,
  playbackTimeMs,
  onPlaybackTimeChange,
  playing,
  onPlayingChange,
}: MotionPanelProps) {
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

  function onAddAsset(asset: MotionAssetEntry) {
    const kind = asset.format === "lottie" ? "lottie" : asset.format === "webm" ? "webm" : "lottie";
    const layer = newMotionLayer(asset.id, kind);
    layer.endMs = asset.durationMs ?? 5000;
    onChange({
      ...timeline,
      enabled: true,
      layers: [...timeline.layers, layer],
    });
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

      <MotionAssetBrowser onAdd={onAddAsset} />

      {timeline.layers.length > 0 ? (
        <MotionLayerList
          layers={timeline.layers}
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
  onPatch: (id: string, partial: Partial<MotionLayer>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-burgundy">Layers</p>
      {props.layers.map((layer, index) => (
        <MotionLayerEditor key={layer.id} layer={layer} index={index} {...props} />
      ))}
    </div>
  );
}

function MotionLayerEditor(props: {
  layer: MotionLayer;
  index: number;
  onPatch: (id: string, partial: Partial<MotionLayer>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const { layer } = props;
  return (
    <details className="rounded-lg border border-champagne/50 p-2 text-sm" open={props.index === 0}>
      <summary className="cursor-pointer text-xs font-medium">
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