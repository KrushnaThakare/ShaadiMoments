"use client";

import {
  getReadyAssets,
  listMotionCategories,
  type MotionAssetCategory,
  type MotionAssetEntry,
} from "@/lib/motion/asset-registry";
import Image from "next/image";
import { useMemo, useState } from "react";

interface MotionAssetBrowserProps {
  onAdd: (asset: MotionAssetEntry) => void;
}

export function MotionAssetBrowser({ onAdd }: MotionAssetBrowserProps) {
  const categories = listMotionCategories();
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "sparkles");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const assetsInCategory = useMemo(() => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat?.assets ?? [];
  }, [categories, categoryId]);

  const readyAssets = getReadyAssets();
  const previewAsset = previewId
    ? readyAssets.find((a) => a.id === previewId)
    : readyAssets[0];

  return (
    <div className="space-y-3 rounded-xl bg-charcoal p-3 text-champagne">
      <p className="text-[11px] uppercase tracking-wide text-champagne/70">Motion library</p>
      <h3 className="heading-display text-lg text-gold">Wedding motion packs</h3>

      <MotionCategoryRow activeId={categoryId} onChange={setCategoryId} categories={categories} />

      <div className="grid gap-2 sm:grid-cols-2">
        {assetsInCategory.length === 0 ? (
          <p className="col-span-2 text-xs text-champagne/60">No assets in this category yet — import required.</p>
        ) : null}
        {assetsInCategory.map((asset) => (
          <MotionAssetCard
            key={asset.id}
            asset={asset}
            selected={previewId === asset.id}
            onSelect={() => setPreviewId(asset.id)}
            onAdd={() => {
              if (asset.status === "ready" && asset.src) onAdd(asset);
            }}
          />
        ))}
      </div>

      {previewAsset?.status === "ready" && previewAsset.src ? (
        <div className="rounded-lg border border-champagne/20 bg-black/40 p-2">
          <p className="mb-1 text-xs text-champagne/80">Live preview</p>
          <div className="relative mx-auto aspect-square w-32">
            {previewAsset.thumbnail ? (
              <Image
                src={previewAsset.thumbnail}
                alt=""
                fill
                className="object-contain"
                unoptimized
              />
            ) : null}
          </div>
          <p className="mt-1 text-center text-xs text-gold">{previewAsset.name}</p>
        </div>
      ) : null}
    </div>
  );
}

function MotionCategoryRow(props: {
  categories: MotionAssetCategory[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {props.categories.map((c) => {
        const hasReady = c.assets?.some((a) => a.status === "ready");
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => props.onChange(c.id)}
            className={`rounded-full px-2 py-0.5 text-[10px] ${
              props.activeId === c.id
                ? "bg-burgundy text-white"
                : hasReady
                  ? "bg-champagne/15 text-champagne hover:bg-champagne/25"
                  : "bg-champagne/5 text-champagne/40"
            }`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}

function MotionAssetCard(props: {
  asset: MotionAssetEntry;
  selected: boolean;
  onSelect: () => void;
  onAdd: () => void;
}) {
  const { asset } = props;
  const ready = asset.status === "ready" && !!asset.src;

  return (
    <div
      className={`rounded-lg border p-2 ${
        props.selected ? "border-gold" : "border-champagne/15"
      } ${ready ? "bg-champagne/5" : "bg-champagne/5 opacity-60"}`}
    >
      <button type="button" className="w-full text-left" onClick={props.onSelect}>
        <div className="relative mb-1 aspect-video w-full overflow-hidden rounded bg-black/50">
          {asset.thumbnail ? (
            <Image src={asset.thumbnail} alt="" fill className="object-cover" unoptimized />
          ) : (
            <span className="flex h-full items-center justify-center text-[10px] text-champagne/50">
              {ready ? "Preview" : "Import required"}
            </span>
          )}
        </div>
        <p className="text-xs font-medium text-champagne">{asset.name}</p>
        <p className="text-[10px] text-champagne/50">
          {asset.format}
          {asset.durationMs ? ` · ${(asset.durationMs / 1000).toFixed(1)}s` : ""}
        </p>
      </button>
      {ready ? (
        <button
          type="button"
          onClick={props.onAdd}
          className="mt-2 w-full rounded bg-burgundy px-2 py-1 text-[11px] text-white hover:bg-burgundy/90"
        >
          Add to timeline
        </button>
      ) : (
        <p className="mt-2 text-[10px] text-amber-200/80">This pack must be imported before use.</p>
      )}
    </div>
  );
}