"use client";

import { GoogleFontsLoader } from "@/components/invitation/google-fonts-loader";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { MusicControls } from "@/components/invitation/music-controls";
import { OpeningExperience } from "@/components/invitation/opening-experience";
import { PublicRsvpForm } from "@/components/invitation/public-rsvp-form";
import { CanvasStage } from "@/components/canvas/canvas-stage";
import { MotionPreview } from "@/components/motion/motion-preview";
import { defaultMotionTimeline, type InvitationMotionTimeline } from "@/lib/motion/motion-types";
import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";
import { useState } from "react";

interface PublicInvitationViewProps {
  document: InvitationDocument;
  canvasLayout: InvitationCanvasLayout | null;
  motionTimeline?: InvitationMotionTimeline | null;
  events: EditorEventItem[];
  gallery: GalleryImage[];
  slug: string;
}

export function PublicInvitationView({
  document,
  canvasLayout,
  motionTimeline,
  events,
  gallery,
  slug,
}: PublicInvitationViewProps) {
  const useCanvas = document.settings.layoutMode === "canvas" && canvasLayout && canvasLayout.blocks.length > 0;
  const [showContent, setShowContent] = useState(
    !document.opening.enabled || document.opening.style === "direct",
  );
  const [openingDone, setOpeningDone] = useState(showContent);

  const effect = document.opening.entranceEffect ?? "fade";
  const entranceClass =
    effect === "slide-up"
      ? "invite-entrance-slide"
      : effect === "zoom-in"
        ? "invite-entrance-zoom"
        : effect === "none"
          ? ""
          : "invite-entrance-fade";

  const fontFamilies = [
    document.design.headingFont,
    document.design.bodyFont,
    document.design.decorativeFont,
    ...(useCanvas ? canvasLayout!.blocks.filter((b) => b.type === "text").map((b) => b.fontFamily) : []),
  ].filter(Boolean) as string[];

  return (
    <div className="relative min-h-screen bg-charcoal/5 py-8">
      <GoogleFontsLoader families={fontFamilies} />
      {!openingDone && document.opening.enabled && document.opening.style !== "direct" ? (
        <OpeningExperience
          doc={document}
          onComplete={() => {
            setOpeningDone(true);
            setShowContent(true);
          }}
        />
      ) : null}
      {showContent ? (
        <MotionPreview timeline={motionTimeline ?? defaultMotionTimeline()} autoPlay>
          <div className={entranceClass}>
            {useCanvas ? (
              <p className="sr-only">
                {document.couple.coupleDisplayName ??
                  `${document.couple.brideName} & ${document.couple.groomName}`}
              </p>
            ) : null}
            {useCanvas && canvasLayout ? (
              <div className="mx-auto max-w-3xl px-2">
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
            {document.settings.rsvpEnabled !== false ? (
              <PublicRsvpForm slug={slug} settings={document.settings} />
            ) : null}
          </div>
        </MotionPreview>
      ) : null}
      <MusicControls music={document.settings.music} active={showContent} />
    </div>
  );
}
