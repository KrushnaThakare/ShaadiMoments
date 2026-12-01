"use client";

import { GoogleFontsLoader } from "@/components/invitation/google-fonts-loader";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { MusicControls } from "@/components/invitation/music-controls";
import { OpeningExperience } from "@/components/invitation/opening-experience";
import { PublicRsvpForm } from "@/components/invitation/public-rsvp-form";
import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";
import { useState } from "react";

interface PublicInvitationViewProps {
  document: InvitationDocument;
  events: EditorEventItem[];
  gallery: GalleryImage[];
  slug: string;
}

export function PublicInvitationView({
  document,
  events,
  gallery,
  slug,
}: PublicInvitationViewProps) {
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
        <div className={entranceClass}>
          <InvitationRenderer
            document={document}
            events={events}
            gallery={gallery}
            showRsvp={false}
            hideOpeningBanner
          />
          {document.settings.rsvpEnabled !== false ? (
            <PublicRsvpForm slug={slug} settings={document.settings} />
          ) : null}
        </div>
      ) : null}
      <MusicControls music={document.settings.music} active={showContent} />
    </div>
  );
}