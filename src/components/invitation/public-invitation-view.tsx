"use client";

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

  return (
    <div className="relative min-h-screen bg-charcoal/5 py-8">
      {!showContent ? (
        <OpeningExperience doc={document} onComplete={() => setShowContent(true)} />
      ) : null}
      {showContent ? (
        <>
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
        </>
      ) : null}
      <MusicControls music={document.settings.music} />
    </div>
  );
}