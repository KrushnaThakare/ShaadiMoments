"use client";

import { InviteImage } from "@/components/invitation/invite-image";
import type { InvitationMusic } from "@/lib/invitation/types";
import { useCallback, useEffect, useState } from "react";

interface MediaItem {
  id: string;
  url: string;
  caption: string | null;
  kind: string;
}

interface MediaPanelProps {
  invitationId: string;
  music: InvitationMusic | undefined;
  onMusicChange: (music: InvitationMusic) => void;
}

export function MediaPanel({ invitationId, music, onMusicChange }: MediaPanelProps) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/invitations/${invitationId}/media`);
    if (!res.ok) return;
    const data = (await res.json()) as { media: MediaItem[] };
    setItems(data.media.filter((m) => m.kind === "photo"));
  }, [invitationId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function onAudioUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const fd = new FormData();
    fd.set("file", file);
    fd.set("kind", "audio");
    const res = await fetch(`/api/invitations/${invitationId}/media`, { method: "POST", body: fd });
    setUploading(false);
    e.target.value = "";
    const data = (await res.json()) as { error?: string; warning?: string; media?: { url: string } };
    if (!res.ok) {
      setError(data.error ?? "Audio upload failed");
      return;
    }
    if (data.warning) setError(data.warning);
    if (!data.media?.url) return;
    onMusicChange({
      enabled: true,
      url: data.media.url,
      title: file.name.replace(/\.[^.]+$/, ""),
    });
  }

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const fd = new FormData();
    fd.set("file", file);
    fd.set("kind", "photo");
    const res = await fetch(`/api/invitations/${invitationId}/media`, { method: "POST", body: fd });
    setUploading(false);
    e.target.value = "";
    const data = (await res.json()) as { error?: string; warning?: string };
    if (!res.ok) {
      setError(data.error ?? "Upload failed");
      return;
    }
    if (data.warning) setError(data.warning);
    await refresh();
  }

  async function remove(id: string) {
    const res = await fetch(`/api/invitations/${invitationId}/media/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setError("Could not delete image");
      return;
    }
    await refresh();
  }

  return (
    <div className="space-y-4">
      <label className="block text-xs font-medium text-muted">Gallery photos</label>
      <input type="file" accept="image/*" onChange={(e) => void onUpload(e)} disabled={uploading} className="text-sm" />
      {uploading ? <p className="text-xs text-muted">Uploading…</p> : null}
      {error ? <p className="text-xs text-burgundy">{error}</p> : null}

      <div className="grid grid-cols-2 gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative overflow-hidden rounded-lg border border-champagne">
            <InviteImage
              src={item.url}
              alt={item.caption ?? "Upload"}
              width={120}
              height={120}
              className="aspect-square h-auto w-full object-cover"
            />
            <button
              type="button"
              onClick={() => void remove(item.id)}
              className="absolute top-1 right-1 rounded bg-white/90 px-1.5 text-[10px] text-burgundy"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      {items.length === 0 ? <p className="text-xs text-muted">No photos yet. JPEG, PNG, WebP or GIF up to 5MB.</p> : null}

      <hr className="border-champagne" />

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={music?.enabled === true}
          onChange={(e) => onMusicChange({ ...music, enabled: e.target.checked, url: music?.url })}
        />
        Background music on invite
      </label>
      <input
        type="file"
        accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,.mp3,.wav"
        onChange={(e) => void onAudioUpload(e)}
        disabled={uploading}
        className="text-sm"
      />
      <p className="text-xs text-muted">Or paste a URL (MP3). Upload uses Cloudinary on production.</p>
      <input
        type="url"
        value={music?.url ?? ""}
        onChange={(e) => onMusicChange({ ...music, enabled: music?.enabled ?? false, url: e.target.value })}
        placeholder="Music file URL (MP3)"
        className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
      />
      <input
        value={music?.title ?? ""}
        onChange={(e) => onMusicChange({ ...music, enabled: music?.enabled ?? false, url: music?.url, title: e.target.value })}
        placeholder="Track title (optional)"
        className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={music?.autoplayOnJourney !== false}
          onChange={(e) =>
            onMusicChange({
              ...music,
              enabled: music?.enabled ?? false,
              url: music?.url,
              autoplayOnJourney: e.target.checked,
            })
          }
        />
        Autoplay when guest enters (after first tap)
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={music?.loop !== false}
          onChange={(e) =>
            onMusicChange({
              ...music,
              enabled: music?.enabled ?? false,
              url: music?.url,
              loop: e.target.checked,
            })
          }
        />
        Loop for whole visit
      </label>
    </div>
  );
}