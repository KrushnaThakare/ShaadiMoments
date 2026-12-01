"use client";

import { INVITATION_FONTS, type InvitationFontOption } from "@/lib/invitation/fonts";

export function FontFamilySelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (family: string) => void;
}) {
  const groups: { title: string; filter: (f: InvitationFontOption) => boolean }[] = [
    { title: "English", filter: (f) => f.scripts.includes("latin") && !f.scripts.includes("devanagari") },
    { title: "Hindi & Marathi (Devanagari)", filter: (f) => f.scripts.includes("devanagari") },
    { title: "Bilingual", filter: (f) => f.scripts.includes("latin") && f.scripts.includes("devanagari") },
  ];

  const inList = INVITATION_FONTS.some((f) => f.family === value);

  return (
    <label className="block space-y-1 text-sm">
      <span className="text-xs font-medium text-muted">{label}</span>
      <select
        value={inList ? value : "__custom"}
        onChange={(e) => {
          if (e.target.value !== "__custom") onChange(e.target.value);
        }}
        className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
      >
        {!inList && value ? (
          <option value="__custom">Custom: {value}</option>
        ) : null}
        {groups.map((g) => {
          const items = INVITATION_FONTS.filter(g.filter);
          if (items.length === 0) return null;
          return (
            <optgroup key={g.title} label={g.title}>
              {items.map((f) => (
                <option key={f.id} value={f.family} style={{ fontFamily: f.family }}>
                  {f.label}
                </option>
              ))}
            </optgroup>
          );
        })}
      </select>
      {!inList ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full rounded-lg border border-champagne px-2 py-1.5 text-xs"
          placeholder="Custom font family"
        />
      ) : null}
    </label>
  );
}