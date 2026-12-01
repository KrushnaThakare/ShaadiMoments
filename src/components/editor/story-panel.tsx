"use client";

import type { InvitationDocument } from "@/lib/invitation/types";
import { listMotionCategories } from "@/lib/motion/asset-registry";
import type { InvitationStory, StoryScene, StorySceneKind } from "@/lib/story/story-types";

const SCENE_KINDS: { value: StorySceneKind; label: string }[] = [
  { value: "gate", label: "Enter gate (first screen)" },
  { value: "announcement", label: "Wedding card / names" },
  { value: "couple-photo", label: "Couple photo" },
  { value: "venue", label: "Venue & date" },
  { value: "events", label: "Events highlight" },
  { value: "full-invite", label: "Full invitation (all sections)" },
  { value: "rsvp", label: "RSVP" },
  { value: "custom", label: "Custom screen" },
];

interface StoryPanelProps {
  story: InvitationStory;
  onChange: (story: InvitationStory) => void;
  document: InvitationDocument;
  invitationId: string;
}

export function StoryPanel({ story, onChange, document, invitationId }: StoryPanelProps) {
  const transitions = listMotionCategories().flatMap((c) =>
    c.assets.filter((a) => a.status === "ready" && a.categoryId === "transitions"),
  );

  function patchScene(id: string, partial: Partial<StoryScene>) {
    onChange({
      ...story,
      scenes: story.scenes.map((s) => (s.id === id ? { ...s, ...partial } : s)),
    });
  }

  function addScene() {
    const id = crypto.randomUUID();
    onChange({
      ...story,
      scenes: [
        ...story.scenes,
        {
          id,
          kind: "custom",
          title: "New scene",
          buttonLabel: "Continue",
          transitionInAssetId: "transition-light-sweep",
        },
      ],
    });
  }

  function removeScene(id: string) {
    onChange({ ...story, scenes: story.scenes.filter((s) => s.id !== id) });
  }

  function moveScene(id: string, dir: -1 | 1) {
    const idx = story.scenes.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const next = idx + dir;
    if (next < 0 || next >= story.scenes.length) return;
    const copy = [...story.scenes];
    const [row] = copy.splice(idx, 1);
    copy.splice(next, 0, row);
    onChange({ ...story, scenes: copy });
  }

  function syncFromCouple() {
    const name =
      document.couple.coupleDisplayName ??
      `${document.couple.brideName} & ${document.couple.groomName}`;
    onChange({
      ...story,
      scenes: story.scenes.map((s) => {
        if (s.kind === "gate") return { ...s, title: document.opening.openingText ?? s.title, subtitle: name };
        if (s.kind === "announcement") return { ...s, title: name, subtitle: document.couple.weddingDateDisplay, body: document.couple.welcomeMessage };
        if (s.kind === "venue") return { ...s, body: document.couple.venueDisplay, subtitle: document.couple.weddingDateDisplay };
        return s;
      }),
    });
  }

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={story.enabled}
          onChange={(e) => onChange({ ...story, enabled: e.target.checked })}
        />
        Enable story journey (page-by-page)
      </label>
      <p className="text-xs text-muted">
        Guests tap through screens: enter → card → venue → full invite. Choose{" "}
        <strong>Layout → Story journey</strong> (this auto-enables story on save). Configure music autoplay in Media.
      </p>
      {story.enabled && document.settings.journeyMode !== "story" ? (
        <p className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-900">
          Story is enabled but Layout is still <strong>Single scroll</strong>. Switch Layout to{" "}
          <strong>Story journey</strong> for guests to see tap-through screens.
        </p>
      ) : null}
      <button type="button" className="text-xs text-burgundy underline" onClick={syncFromCouple}>
        Sync text from Couple / Opening
      </button>

      {story.scenes.map((scene, index) => (
        <details key={scene.id} className="rounded-lg border border-champagne/50 p-2 text-sm" open={index === 0}>
          <summary className="cursor-pointer font-medium">
            {index + 1}. {SCENE_KINDS.find((k) => k.value === scene.kind)?.label ?? scene.kind}
          </summary>
          <div className="mt-2 space-y-2">
            <label className="block text-xs">
              Screen type
              <select
                value={scene.kind}
                onChange={(e) => patchScene(scene.id, { kind: e.target.value as StorySceneKind })}
                className="mt-1 w-full rounded border px-2 py-1"
              >
                {SCENE_KINDS.map((k) => (
                  <option key={k.value} value={k.value}>
                    {k.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs">
              Title
              <input
                value={scene.title}
                onChange={(e) => patchScene(scene.id, { title: e.target.value })}
                className="mt-1 w-full rounded border px-2 py-1"
              />
            </label>
            <label className="block text-xs">
              Subtitle
              <input
                value={scene.subtitle ?? ""}
                onChange={(e) => patchScene(scene.id, { subtitle: e.target.value })}
                className="mt-1 w-full rounded border px-2 py-1"
              />
            </label>
            <label className="block text-xs">
              Body
              <textarea
                value={scene.body ?? ""}
                onChange={(e) => patchScene(scene.id, { body: e.target.value })}
                className="mt-1 w-full rounded border px-2 py-1"
                rows={2}
              />
            </label>
            {(scene.kind === "couple-photo" || scene.imageUrl) && (
              <label className="block text-xs">
                Image URL (upload in Media, paste URL)
                <input
                  value={scene.imageUrl ?? ""}
                  onChange={(e) => patchScene(scene.id, { imageUrl: e.target.value })}
                  className="mt-1 w-full rounded border px-2 py-1"
                  placeholder="https://…"
                />
                <a
                  href={`/dashboard/invitations/${invitationId}/edit`}
                  className="text-[10px] text-burgundy underline"
                >
                  Tip: upload photo in Media panel
                </a>
              </label>
            )}
            <label className="block text-xs">
              Button label
              <input
                value={scene.buttonLabel ?? ""}
                onChange={(e) => patchScene(scene.id, { buttonLabel: e.target.value })}
                className="mt-1 w-full rounded border px-2 py-1"
              />
            </label>
            <label className="block text-xs">
              Transition when entering this screen
              <select
                value={scene.transitionInAssetId ?? ""}
                onChange={(e) => patchScene(scene.id, { transitionInAssetId: e.target.value || undefined })}
                className="mt-1 w-full rounded border px-2 py-1"
              >
                <option value="">None</option>
                {transitions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-[10px] text-muted">Per-scene motion: use Motion panel (global) or we add scene layers next.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="text-[11px] underline" onClick={() => moveScene(scene.id, -1)}>
                Move up
              </button>
              <button type="button" className="text-[11px] underline" onClick={() => moveScene(scene.id, 1)}>
                Move down
              </button>
              {story.scenes.length > 1 ? (
                <button type="button" className="text-[11px] text-red-800 underline" onClick={() => removeScene(scene.id)}>
                  Remove
                </button>
              ) : null}
            </div>
          </div>
        </details>
      ))}

      <button
        type="button"
        onClick={addScene}
        className="w-full rounded-lg border border-dashed border-burgundy/40 py-2 text-xs text-burgundy"
      >
        + Add screen
      </button>
    </div>
  );
}