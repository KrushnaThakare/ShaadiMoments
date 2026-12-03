"use client";

import { GoogleFontsLoader } from "@/components/invitation/google-fonts-loader";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { MusicControls } from "@/components/invitation/music-controls";
import { OpeningExperience } from "@/components/invitation/opening-experience";
import { StoryJourney } from "@/components/invitation/story-journey";
import { PublicRsvpForm } from "@/components/invitation/public-rsvp-form";
import { CanvasStage } from "@/components/canvas/canvas-stage";
import { MotionPreview } from "@/components/motion/motion-preview";
import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import { defaultMotionTimeline, type InvitationMotionTimeline } from "@/lib/motion/motion-types";
import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";
import type { InvitationStory } from "@/lib/story/story-types";
import { useState } from "react";

interface PublicInvitationViewProps {
  document: InvitationDocument;
  canvasLayout: InvitationCanvasLayout | null;
  motionTimeline?: InvitationMotionTimeline | null;
  motionUploads?: MotionAssetEntry[];
  story?: InvitationStory | null;
  events: EditorEventItem[];
  gallery: GalleryImage[];
  slug: string;
}

export function PublicInvitationView({
  document,
  canvasLayout,
  motionTimeline,
  motionUploads = [],
  story,
  events,
  gallery,
  slug,
}: PublicInvitationViewProps) {
  const useCanvas = document.settings.layoutMode === "canvas" && canvasLayout && canvasLayout.blocks.length > 0;
  const storyMode =
    document.settings.journeyMode === "story" && story?.enabled === true && (story.scenes?.length ?? 0) > 0;
  const [showContent, setShowContent] = useState(
    storyMode || !document.opening.enabled || document.opening.style === "direct",
  );
  const [openingDone, setOpeningDone] = useState(showContent);
  const [journeyStarted, setJourneyStarted] = useState(!storyMode && showContent);

  const effect = document.opening.entranceEffect ?? "fade";
  const entranceClass =
    effect === "slide-up"
      ? "invite-entrance-slide"
      : effect === "zoom-in"
        ? "invite-entrance-zoom"
        : effect === "none"
          ? ""
          : "invite-entrance-fade";

  const motion = motionTimeline ?? defaultMotionTimeline();
  const storyReels =
    motion.enabled &&
    motion.layers.length > 0 &&
    motion.aspectRatio === "9:16";

  const fontFamilies = [
    document.design.headingFont,
    document.design.bodyFont,
    document.design.decorativeFont,
    ...(useCanvas ? canvasLayout!.blocks.filter((b) => b.type === "text").map((b) => b.fontFamily) : []),
  ].filter(Boolean) as string[];

  return (
    <div className="relative min-h-screen bg-charcoal/5 py-8">
      <GoogleFontsLoader families={fontFamilies} />
      {!storyMode && !openingDone && document.opening.enabled && document.opening.style !== "direct" ? (
        <OpeningExperience
          doc={document}
          onComplete={() => {
            setOpeningDone(true);
            setShowContent(true);
            setJourneyStarted(true);
          }}
        />
      ) : null}
      {showContent && storyMode && story ? (
        <StoryJourney
          document={document}
          story={story}
          globalMotion={motion}
          customMotionAssets={motionUploads}
          canvasLayout={canvasLayout}
          events={events}
          gallery={gallery}
          slug={slug}
          onJourneyStart={() => setJourneyStarted(true)}
        />
      ) : null}
      {showContent && !storyMode ? (
        <div className={storyReels ? "mx-auto w-full max-w-md px-2" : undefined}>
          <MotionPreview timeline={motion} customMotionAssets={motionUploads} autoPlay frameAspect={storyReels}>
            <div className={entranceClass}>
              {useCanvas ? (
                <p className="sr-only">
                  {document.couple.coupleDisplayName ??
                    `${document.couple.brideName} & ${document.couple.groomName}`}
                </p>
              ) : null}
              {useCanvas && canvasLayout ? (
                <div className={storyReels ? "px-1" : "mx-auto max-w-3xl px-2"}>
                  <CanvasStage layout={canvasLayout} />
                </div>
              ) : null}
              <InvitationRenderer
                document={document}
                events={events}
                gallery={gallery}
                showRsvp={false}
                hideOpeningBanner
                showHero={!useCanvas}
              />
              {!storyReels && document.settings.rsvpEnabled !== false ? (
                <PublicRsvpForm slug={slug} settings={document.settings} />
              ) : null}
            </div>
          </MotionPreview>
          {storyReels && document.settings.rsvpEnabled !== false ? (
            <div className="mt-6">
              <PublicRsvpForm slug={slug} settings={document.settings} />
            </div>
          ) : null}
        </div>
      ) : null}
      <MusicControls
        music={document.settings.music}
        active={showContent}
        journeyStarted={journeyStarted}
      />
    </div>
  );
}
