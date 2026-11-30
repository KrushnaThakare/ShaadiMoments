"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { defaultInvitationDocument } from "@/lib/invitation/defaults";
import type { InvitationDocument } from "@/lib/invitation/types";

const panels = [
  "Couple",
  "Family",
  "Events",
  "Design",
  "Sections",
  "Opening",
  "RSVP",
] as const;

interface EditorShellProps {
  mode: "create" | "edit";
}

export function EditorShell({ mode }: EditorShellProps) {
  const [doc, setDoc] = useState<InvitationDocument>(defaultInvitationDocument);
  const [activePanel, setActivePanel] = useState<(typeof panels)[number]>("Couple");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="heading-display text-2xl">
            {mode === "create" ? "Invitation editor" : "Edit invitation"}
          </h1>
          <p className="text-xs text-muted">Autosave, publish, and AI Concierge — Phase 3+</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm">
            Save draft
          </Button>
          <Button type="button" size="sm">
            Publish
          </Button>
        </div>
      </header>

      <div className="grid flex-1 gap-4 lg:grid-cols-[240px_1fr_280px]">
        <aside className="premium-card h-fit space-y-1 p-3 lg:sticky lg:top-4">
          {panels.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setActivePanel(p)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                activePanel === p ? "bg-burgundy text-white" : "hover:bg-champagne/50"
              }`}
            >
              {p}
            </button>
          ))}
        </aside>

        <section className="premium-card flex flex-col p-4">
          <div className="mb-3 flex gap-2">
            <PreviewToggle
              label="Desktop"
              active={previewMode === "desktop"}
              onClick={() => setPreviewMode("desktop")}
            />
            <PreviewToggle
              label="Mobile"
              active={previewMode === "mobile"}
              onClick={() => setPreviewMode("mobile")}
            />
          </div>
          <div
            className={`mx-auto w-full overflow-auto rounded-xl border border-champagne bg-white ${
              previewMode === "mobile" ? "max-w-sm" : "max-w-3xl"
            }`}
          >
            <InvitationRenderer document={doc} />
          </div>
        </section>

        <aside className="premium-card space-y-4 p-4">
          <h2 className="text-sm font-semibold text-burgundy">{activePanel}</h2>
          {activePanel === "Couple" ? (
            <>
              <Field
                label="Bride name"
                value={doc.couple.brideName}
                onChange={(v) =>
                  setDoc((d) => ({ ...d, couple: { ...d.couple, brideName: v } }))
                }
              />
              <Field
                label="Groom name"
                value={doc.couple.groomName}
                onChange={(v) =>
                  setDoc((d) => ({ ...d, couple: { ...d.couple, groomName: v } }))
                }
              />
              <Field
                label="Wedding date"
                value={doc.couple.weddingDateDisplay}
                onChange={(v) =>
                  setDoc((d) => ({ ...d, couple: { ...d.couple, weddingDateDisplay: v } }))
                }
              />
            </>
          ) : (
            <p className="text-sm text-muted">
              Controls for {activePanel} will connect to the API in Phase 3.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}

function PreviewToggle({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        active ? "bg-burgundy text-white" : "border border-champagne"
      }`}
    >
      {label}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-muted">{label}</label>
      <input
        className="mt-1 w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}