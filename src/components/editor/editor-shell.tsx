"use client";

import { CanvasStage } from "@/components/canvas/canvas-stage";
import { CanvasPanel } from "@/components/editor/canvas-panel";
import { FontFamilySelect } from "@/components/editor/font-family-select";
import { EventsPanel } from "@/components/editor/events-panel";
import { defaultCanvasLayout } from "@/lib/invitation/canvas-types";
import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import type { InvitationMotionTimeline } from "@/lib/motion/motion-types";
import { GoogleFontsLoader } from "@/components/invitation/google-fonts-loader";
import { MediaPanel } from "@/components/editor/media-panel";
import { MotionPanel } from "@/components/editor/motion-panel";
import { StoryPanel } from "@/components/editor/story-panel";
import { MotionPreview } from "@/components/motion/motion-preview";
import { SharePanel } from "@/components/editor/share-panel";
import { EditorField } from "@/components/editor/editor-field";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { Button } from "@/components/ui/button";
import { useInvitationEditor } from "@/hooks/use-invitation-editor";
import { DESIGN_PALETTES } from "@/lib/invitation/palettes";
import type { EditorEventItem, InvitationDocument } from "@/lib/invitation/types";
import type { Visibility } from "@prisma/client";
import Link from "next/link";
import type { MotionLayer } from "@/lib/motion/motion-types";
import type { InvitationStory } from "@/lib/story/story-types";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const panels = [
  "Layout",
  "Canvas",
  "Couple",
  "Family",
  "Events",
  "Design",
  "Opening",
  "Story",
  "Motion",
  "Media",
  "Share",
  "RSVP",
] as const;

type Panel = (typeof panels)[number];

interface EditorShellProps {
  invitationId: string;
  initialTitle: string;
  initialSlug: string;
  initialVisibility: Visibility;
  initialDocument: InvitationDocument;
  initialEvents: EditorEventItem[];
  initialCanvas: InvitationCanvasLayout;
  initialMotion: InvitationMotionTimeline;
  initialStory: InvitationStory;
  initialMotionUploads: import("@/lib/motion/asset-registry").MotionAssetEntry[];
  initialStatus: string;
}

export function EditorShell({
  invitationId,
  initialTitle,
  initialSlug,
  initialVisibility,
  initialDocument,
  initialEvents,
  initialCanvas,
  initialMotion,
  initialStory,
  initialMotionUploads,
  initialStatus,
}: EditorShellProps) {
  const router = useRouter();
  const [activePanel, setActivePanel] = useState<Panel>("Layout");
  const [selectedCanvasId, setSelectedCanvasId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile" | "reels">("reels");
  const [publishUrl, setPublishUrl] = useState<string | null>(null);
  const [motionScrubMs, setMotionScrubMs] = useState(0);
  const [motionPlaying, setMotionPlaying] = useState(true);
  const [selectedMotionLayerId, setSelectedMotionLayerId] = useState<string | null>(null);
  const previewStageRef = useRef<HTMLDivElement>(null);

  const editor = useInvitationEditor({
    invitationId,
    initialTitle,
    initialSlug,
    initialVisibility,
    initialDocument,
    initialEvents,
    initialCanvas,
    initialMotion,
    initialStory,
    initialMotionUploads,
    initialStatus,
  });

  const {
    document: doc,
    setDocument,
    events,
    slug,
    visibility,
    canvasLayout,
    setCanvasLayout,
    motionTimeline,
    setMotionTimeline,
    story,
    setStory,
    motionUploads,
    setMotionUploads,
  } = editor;
  const canvasMode = doc.settings.layoutMode === "canvas";

  useEffect(() => {
    if (activePanel === "Motion") setPreviewMode("reels");
  }, [activePanel]);

  function patchMotionLayer(id: string, partial: Partial<MotionLayer>) {
    setMotionTimeline({
      ...motionTimeline,
      layers: motionTimeline.layers.map((l) => (l.id === id ? { ...l, ...partial } : l)),
    });
  }

  function patchCouple<K extends keyof InvitationDocument["couple"]>(
    key: K,
    value: InvitationDocument["couple"][K],
  ) {
    setDocument((d) => ({ ...d, couple: { ...d.couple, [key]: value } }));
  }

  function patchFamily<K extends keyof InvitationDocument["family"]>(
    key: K,
    value: InvitationDocument["family"][K],
  ) {
    setDocument((d) => ({ ...d, family: { ...d.family, [key]: value } }));
  }

  function patchDesign(partial: Partial<InvitationDocument["design"]>) {
    setDocument((d) => ({ ...d, design: { ...d.design, ...partial } }));
  }

  function patchOpening(partial: Partial<InvitationDocument["opening"]>) {
    setDocument((d) => ({ ...d, opening: { ...d.opening, ...partial } }));
  }

  function patchSettings(partial: Partial<InvitationDocument["settings"]>) {
    setDocument((d) => ({ ...d, settings: { ...d.settings, ...partial } }));
  }

  function patchWedding(partial: Partial<InvitationDocument["wedding"]>) {
    setDocument((d) => ({ ...d, wedding: { ...d.wedding, ...partial } }));
  }

  async function onPublish() {
    const url = await editor.publish();
    if (url) {
      setPublishUrl(url);
      router.refresh();
    }
  }

  const saveLabel =
    editor.saveStatus === "saving"
      ? "Saving…"
      : editor.saveStatus === "error"
        ? "Save failed"
        : editor.dirty
          ? "Unsaved changes"
          : "All changes saved";

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <input
            value={editor.title}
            onChange={(e) => editor.setTitle(e.target.value)}
            className="heading-display w-full max-w-md border-0 bg-transparent text-2xl outline-none focus:underline"
            aria-label="Invitation title"
          />
          <p className="text-xs text-muted">
            {saveLabel}
            {editor.status === "PUBLISHED" ? " · Published" : " · Draft"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => editor.saveNow()}>
            Save now
          </Button>
          {editor.status === "PUBLISHED" ? (
            <>
              <Link
                href={`/invite/${slug}`}
                target="_blank"
                className="text-xs text-burgundy underline"
              >
                View live
              </Link>
              <Button type="button" variant="ghost" size="sm" onClick={() => editor.unpublish()}>
                Unpublish
              </Button>
            </>
          ) : (
            <Button type="button" size="sm" onClick={onPublish}>
              Publish
            </Button>
          )}
        </div>
      </header>

      {publishUrl ? (
        <p className="rounded-lg bg-emerald/10 px-4 py-2 text-sm text-emerald">
          Published! Share: <Link href={publishUrl}>{publishUrl}</Link>
        </p>
      ) : null}

      <div className="grid flex-1 gap-4 lg:grid-cols-[240px_1fr_300px]">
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
            <PreviewToggle
              label="Reels 9:16"
              active={previewMode === "reels"}
              onClick={() => setPreviewMode("reels")}
            />
          </div>
          <GoogleFontsLoader
            families={[doc.design.headingFont, doc.design.bodyFont, doc.design.decorativeFont].filter(
              Boolean,
            ) as string[]}
          />
          <div
            className={
              previewMode === "reels"
                ? "mx-auto w-full"
                : `mx-auto w-full overflow-auto rounded-xl border border-champagne bg-white ${
                    previewMode === "mobile" ? "max-w-sm" : "max-w-3xl"
                  }`
            }
          >
            <MotionPreview
              ref={previewStageRef}
              timeline={motionTimeline}
              customMotionAssets={motionUploads}
              autoPlay={motionPlaying}
              scrubTimeMs={motionPlaying ? undefined : motionScrubMs}
              frameAspect={previewMode === "reels"}
              editing={activePanel === "Motion"}
              selectedLayerId={selectedMotionLayerId}
              onSelectLayer={setSelectedMotionLayerId}
              onLayerPatch={patchMotionLayer}
              className={previewMode === "reels" ? "" : "rounded-xl border border-champagne bg-white"}
            >
              {canvasMode ? (
                <CanvasStage
                  layout={canvasLayout}
                  editing={activePanel === "Canvas"}
                  selectedId={selectedCanvasId}
                  onSelect={setSelectedCanvasId}
                  onLayoutChange={setCanvasLayout}
                />
              ) : (
                <InvitationRenderer document={doc} events={events} />
              )}
            </MotionPreview>
          </div>
        </section>

        <aside className="premium-card max-h-[70vh] space-y-4 overflow-y-auto p-4">
          <h2 className="text-sm font-semibold text-burgundy">{activePanel}</h2>

          {activePanel === "Layout" ? (
            <div className="space-y-3">
              <p className="text-xs text-muted">
                <strong>Template</strong> uses the classic invitation. <strong>Canvas</strong> lets you drag text and
                images on a custom stage (events and RSVP still appear below).
              </p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="layoutMode"
                  checked={!canvasMode}
                  onChange={() => patchSettings({ layoutMode: "template" })}
                />
                Template layout
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="layoutMode"
                  checked={canvasMode}
                  onChange={() => {
                    patchSettings({ layoutMode: "canvas" });
                    if (canvasLayout.blocks.length === 0) {
                      setCanvasLayout(defaultCanvasLayout(doc.design));
                    }
                    setActivePanel("Canvas");
                  }}
                />
                Canvas layout (movable blocks)
              </label>
              <hr className="border-champagne/50" />
              <p className="text-xs font-medium text-burgundy">Guest journey</p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="journeyMode"
                  checked={doc.settings.journeyMode !== "story"}
                  onChange={() => {
                    patchSettings({ journeyMode: "scroll" });
                    setStory({ ...story, enabled: false });
                  }}
                />
                Single scroll (classic)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="journeyMode"
                  checked={doc.settings.journeyMode === "story"}
                  onChange={() => {
                    patchSettings({ journeyMode: "story" });
                    setStory({ ...story, enabled: true });
                    setActivePanel("Story");
                  }}
                />
                Story journey (tap through screens)
              </label>
              <p className="text-[10px] text-muted">
                Story mode uses the <strong>Story</strong> panel. Opening envelope is skipped when story is enabled.
              </p>
            </div>
          ) : null}

          {activePanel === "Canvas" ? (
            <CanvasPanel
              layout={canvasLayout}
              design={doc.design}
              invitationId={invitationId}
              selectedId={selectedCanvasId}
              onSelect={setSelectedCanvasId}
              onChange={setCanvasLayout}
            />
          ) : null}

          {activePanel === "Couple" ? (
            <PanelFields>
              <EditorField label="Bride name" value={doc.couple.brideName} onChange={(v) => patchCouple("brideName", v)} />
              <EditorField label="Groom name" value={doc.couple.groomName} onChange={(v) => patchCouple("groomName", v)} />
              <EditorField
                label="Display name"
                value={doc.couple.coupleDisplayName ?? ""}
                onChange={(v) => patchCouple("coupleDisplayName", v)}
              />
              <EditorField
                label="Wedding date (display)"
                value={doc.couple.weddingDateDisplay}
                onChange={(v) => patchCouple("weddingDateDisplay", v)}
              />
              <EditorField
                label="Venue / location"
                value={doc.couple.venueDisplay}
                onChange={(v) => patchCouple("venueDisplay", v)}
              />
              <EditorField
                label="Welcome message"
                value={doc.couple.welcomeMessage}
                onChange={(v) => patchCouple("welcomeMessage", v)}
                multiline
              />
              <EditorField
                label="Our story"
                value={doc.couple.loveStory ?? ""}
                onChange={(v) => patchCouple("loveStory", v)}
                multiline
              />
              <label className="block text-xs font-medium text-muted">Wedding date (countdown)</label>
              <input
                type="datetime-local"
                value={
                  doc.wedding.weddingDateIso
                    ? doc.wedding.weddingDateIso.slice(0, 16)
                    : ""
                }
                onChange={(e) =>
                  patchWedding({
                    weddingDateIso: e.target.value ? new Date(e.target.value).toISOString() : undefined,
                  })
                }
                className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.showCountdown !== false}
                  onChange={(e) => patchSettings({ showCountdown: e.target.checked })}
                />
                Show countdown on live invite
              </label>
            </PanelFields>
          ) : null}

          {activePanel === "Family" ? (
            <PanelFields>
              <EditorField
                label="Bride's father"
                value={doc.family.brideFather ?? ""}
                onChange={(v) => patchFamily("brideFather", v)}
              />
              <EditorField
                label="Bride's mother"
                value={doc.family.brideMother ?? ""}
                onChange={(v) => patchFamily("brideMother", v)}
              />
              <EditorField
                label="Groom's father"
                value={doc.family.groomFather ?? ""}
                onChange={(v) => patchFamily("groomFather", v)}
              />
              <EditorField
                label="Groom's mother"
                value={doc.family.groomMother ?? ""}
                onChange={(v) => patchFamily("groomMother", v)}
              />
              <EditorField
                label="Family introduction"
                value={doc.family.familyIntroduction ?? ""}
                onChange={(v) => patchFamily("familyIntroduction", v)}
                multiline
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.family.showFamily !== false}
                  onChange={(e) => patchFamily("showFamily", e.target.checked)}
                />
                Show family section
              </label>
            </PanelFields>
          ) : null}

          {activePanel === "Events" ? (
            <EventsPanel
              invitationId={invitationId}
              events={events}
              onRefresh={editor.refreshEvents}
            />
          ) : null}

          {activePanel === "Design" ? (
            <div className="space-y-3">
              <p className="text-xs text-muted">Color palettes</p>
              <div className="grid gap-2">
                {DESIGN_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => patchDesign(palette.tokens)}
                    className="rounded-lg border border-champagne px-3 py-2 text-left text-xs hover:border-gold"
                  >
                    {palette.label}
                    <span
                      className="mt-1 block h-2 w-full rounded"
                      style={{
                        background: `linear-gradient(90deg, ${palette.tokens.backgroundColor}, ${palette.tokens.accentColor})`,
                      }}
                    />
                  </button>
                ))}
              </div>
              <FontFamilySelect
                label="Heading font"
                value={doc.design.headingFont}
                onChange={(v) => patchDesign({ headingFont: v })}
              />
              <FontFamilySelect
                label="Body font"
                value={doc.design.bodyFont}
                onChange={(v) => patchDesign({ bodyFont: v })}
              />
              <p className="text-xs text-muted">Custom colors</p>
              {(
                [
                  ["Background", "backgroundColor"],
                  ["Heading", "headingColor"],
                  ["Body text", "bodyColor"],
                  ["Accent", "accentColor"],
                  ["Button", "buttonColor"],
                ] as const
              ).map(([label, key]) => (
                <label key={key} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-muted">{label}</span>
                  <input
                    type="color"
                    value={doc.design[key]}
                    onChange={(e) => patchDesign({ [key]: e.target.value })}
                    className="h-8 w-12 cursor-pointer rounded border border-champagne"
                  />
                </label>
              ))}
            </div>
          ) : null}

          {activePanel === "Opening" ? (
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.opening.enabled}
                  onChange={(e) => patchOpening({ enabled: e.target.checked })}
                />
                Enable opening animation
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.opening.allowSkip !== false}
                  onChange={(e) => patchOpening({ allowSkip: e.target.checked })}
                />
                Allow guests to skip
              </label>
              <label className="text-xs font-medium text-muted">Style</label>
              <select
                value={doc.opening.style}
                onChange={(e) =>
                  patchOpening({
                    style: e.target.value as InvitationDocument["opening"]["style"],
                  })
                }
                className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
              >
                <option value="envelope">Animated envelope</option>
                <option value="cinematic">Cinematic intro</option>
                <option value="mandala">Mandala (rotating)</option>
                <option value="curtain">Curtain reveal</option>
                <option value="direct">Direct invitation</option>
              </select>
              <label className="text-xs font-medium text-muted">After “Enter invitation”</label>
              <select
                value={doc.opening.entranceEffect ?? "fade"}
                onChange={(e) =>
                  patchOpening({
                    entranceEffect: e.target.value as InvitationDocument["opening"]["entranceEffect"],
                  })
                }
                className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
              >
                <option value="fade">Fade in</option>
                <option value="slide-up">Slide up</option>
                <option value="zoom-in">Zoom in</option>
                <option value="none">No animation</option>
              </select>
              <EditorField
                label="Opening text"
                value={doc.opening.openingText ?? ""}
                onChange={(v) => patchOpening({ openingText: v })}
              />
            </div>
          ) : null}

          {activePanel === "Story" ? (
            <StoryPanel
              story={story}
              document={doc}
              invitationId={invitationId}
              onChange={(next) => {
                setStory(next);
                if (next.enabled) patchSettings({ journeyMode: "story" });
                else if (doc.settings.journeyMode === "story") patchSettings({ journeyMode: "scroll" });
              }}
            />
          ) : null}

          {activePanel === "Motion" ? (
            <MotionPanel
              invitationId={invitationId}
              timeline={motionTimeline}
              motionUploads={motionUploads}
              onMotionUploadsChange={setMotionUploads}
              onChange={(next) => {
                setMotionTimeline(next);
                patchSettings({ playbackMode: next.layers.length > 0 ? "motion" : doc.settings.playbackMode });
              }}
              playbackTimeMs={motionScrubMs}
              onPlaybackTimeChange={setMotionScrubMs}
              playing={motionPlaying}
              onPlayingChange={setMotionPlaying}
              selectedLayerId={selectedMotionLayerId}
              onSelectLayer={setSelectedMotionLayerId}
              previewStageRef={previewStageRef}
            />
          ) : null}

          {activePanel === "Media" ? (
            <MediaPanel
              invitationId={invitationId}
              music={doc.settings.music}
              onMusicChange={(music) => patchSettings({ music })}
            />
          ) : null}

          {activePanel === "Share" ? (
            <SharePanel
              invitationId={invitationId}
              slug={slug}
              visibility={visibility}
              onSlugChange={editor.setSlug}
              onVisibilityChange={editor.setVisibility}
              onSavePrivacy={editor.savePrivacy}
              whatsappMessage={doc.settings.shareWhatsappMessage ?? ""}
              onWhatsappMessageChange={(msg) => patchSettings({ shareWhatsappMessage: msg })}
            />
          ) : null}

          {activePanel === "RSVP" ? (
            <PanelFields>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.rsvpEnabled !== false}
                  onChange={(e) => patchSettings({ rsvpEnabled: e.target.checked })}
                />
                Enable RSVP on live invitation
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.requireEmail === true}
                  onChange={(e) => patchSettings({ requireEmail: e.target.checked })}
                />
                Require email
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.collectPhone === true}
                  onChange={(e) => patchSettings({ collectPhone: e.target.checked })}
                />
                Collect phone number
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.collectMealPreference === true}
                  onChange={(e) => patchSettings({ collectMealPreference: e.target.checked })}
                />
                Collect meal preference
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={doc.settings.collectDietaryNotes === true}
                  onChange={(e) => patchSettings({ collectDietaryNotes: e.target.checked })}
                />
                Collect dietary notes
              </label>
              <EditorField
                label="Max guests per RSVP"
                value={String(doc.settings.maxAttendeeCount ?? 10)}
                onChange={(v) => {
                  const n = parseInt(v, 10);
                  patchSettings({ maxAttendeeCount: Number.isNaN(n) ? 10 : Math.min(50, Math.max(1, n)) });
                }}
              />
              <label className="block text-xs font-medium text-muted">RSVP deadline</label>
              <input
                type="date"
                value={doc.settings.rsvpDeadline?.slice(0, 10) ?? ""}
                onChange={(e) =>
                  patchSettings({
                    rsvpDeadline: e.target.value ? `${e.target.value}T23:59:59.000Z` : undefined,
                  })
                }
                className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
              />
              <EditorField
                label="Intro text above form"
                value={doc.settings.rsvpIntro ?? ""}
                onChange={(v) => patchSettings({ rsvpIntro: v })}
                multiline
              />
              <EditorField
                label="Confirmation message"
                value={doc.settings.rsvpConfirmationMessage ?? ""}
                onChange={(v) => patchSettings({ rsvpConfirmationMessage: v })}
                multiline
              />
              <Link
                href={`/dashboard/rsvp?invitationId=${invitationId}`}
                className="text-xs text-burgundy underline"
              >
                View RSVP responses →
              </Link>
            </PanelFields>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function PanelFields({ children }: { children: React.ReactNode }) {
  return <div className="space-y-3">{children}</div>;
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