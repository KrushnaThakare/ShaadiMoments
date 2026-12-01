"use client";

import { Button } from "@/components/ui/button";
import { Visibility } from "@prisma/client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface SharePanelProps {
  invitationId: string;
  slug: string;
  visibility: Visibility;
  onSlugChange: (slug: string) => void;
  onVisibilityChange: (v: Visibility) => void;
  onSavePrivacy: (opts: {
    slug?: string;
    visibility?: Visibility;
    accessPassword?: string;
    clearAccessPassword?: boolean;
  }) => Promise<boolean>;
  whatsappMessage: string;
  onWhatsappMessageChange: (msg: string) => void;
}

export function SharePanel({
  invitationId,
  slug,
  visibility,
  onSlugChange,
  onVisibilityChange,
  onSavePrivacy,
  whatsappMessage,
  onWhatsappMessageChange,
}: SharePanelProps) {
  const [password, setPassword] = useState("");
  const [clearPassword, setClearPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [share, setShare] = useState<{
    publicUrl: string;
    whatsappUrl: string;
    qrDataUrl: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadShare = useCallback(async () => {
    const res = await fetch(`/api/invitations/${invitationId}/share`);
    if (!res.ok) return;
    const data = (await res.json()) as {
      publicUrl: string;
      whatsappUrl: string;
      qrDataUrl: string;
    };
    setShare(data);
  }, [invitationId]);

  useEffect(() => {
    void loadShare();
  }, [loadShare, slug]);

  async function savePrivacy() {
    setSaving(true);
    setError(null);
    const ok = await onSavePrivacy({
      slug,
      visibility,
      accessPassword: password || undefined,
      clearAccessPassword: clearPassword,
    });
    setSaving(false);
    if (!ok) {
      setError("Could not save privacy settings.");
      return;
    }
    setPassword("");
    setClearPassword(false);
    await loadShare();
  }

  return (
    <div className="space-y-4">
      <EditorField label="Public slug" value={slug} onChange={onSlugChange} hint="Lowercase, numbers, hyphens" />

      <label className="block text-xs font-medium text-muted">Visibility</label>
      <select
        value={visibility}
        onChange={(e) => onVisibilityChange(e.target.value as Visibility)}
        className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
      >
        <option value={Visibility.PUBLIC}>Public (search & share)</option>
        <option value={Visibility.UNLISTED}>Unlisted (link only)</option>
        <option value={Visibility.PASSWORD_PROTECTED}>Password protected</option>
        <option value={Visibility.PRIVATE}>Private (owner only)</option>
      </select>

      {visibility === Visibility.PASSWORD_PROTECTED ? (
        <>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New access password"
            className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
            autoComplete="new-password"
          />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={clearPassword} onChange={(e) => setClearPassword(e.target.checked)} />
            Remove password
          </label>
        </>
      ) : null}

      <Button type="button" size="sm" onClick={() => void savePrivacy()} disabled={saving}>
        {saving ? "Saving…" : "Save slug & privacy"}
      </Button>
      {error ? <p className="text-xs text-burgundy">{error}</p> : null}

      <hr className="border-champagne" />

      <textarea
        value={whatsappMessage}
        onChange={(e) => onWhatsappMessageChange(e.target.value)}
        rows={3}
        className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
        placeholder="WhatsApp share message"
      />

      {share ? (
        <div className="space-y-3">
          <p className="break-all text-xs">
            Link:{" "}
            <a href={share.publicUrl} target="_blank" rel="noreferrer" className="text-burgundy underline">
              {share.publicUrl}
            </a>
          </p>
          <a
            href={share.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-sm text-burgundy underline"
          >
            Share on WhatsApp
          </a>
          <Image
            src={share.qrDataUrl}
            alt="QR code for invitation link"
            width={200}
            height={200}
            className="rounded-lg border border-champagne"
            unoptimized
          />
        </div>
      ) : (
        <p className="text-xs text-muted">Publish to generate QR code.</p>
      )}
    </div>
  );
}

function EditorField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <label className="block space-y-1 text-sm">
      <span className="text-xs font-medium text-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
      />
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  );
}