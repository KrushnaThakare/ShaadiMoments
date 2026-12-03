import { InvitePasswordGate } from "@/components/invitation/invite-password-gate";
import { PublicInvitationView } from "@/components/invitation/public-invitation-view";
import { canvasFromSections } from "@/lib/invitation/canvas-mapper";
import { motionUploadsFromSections } from "@/lib/motion/custom-motion-mapper";
import { motionOrDefault } from "@/lib/motion/motion-mapper";
import { storyOrDefault } from "@/lib/story/story-mapper";
import { documentFromInvitation, eventToEditorItem } from "@/lib/invitation/db-mapper";
import type { GalleryImage } from "@/lib/invitation/types";
import { inviteAccessCookieName, verifyInviteAccess } from "@/lib/invite-access";
import { getSiteUrl } from "@/lib/site-url";
import { prisma } from "@/lib/prisma";
import { InvitationStatus, Visibility } from "@prisma/client";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await prisma.invitation.findUnique({
    where: { slug },
  });

  if (!invitation || invitation.status !== InvitationStatus.PUBLISHED) {
    return {
      title: "Invitation",
      robots: { index: false, follow: false },
    };
  }

  const doc = documentFromInvitation(invitation);
  const title = doc.couple.coupleDisplayName ?? `${doc.couple.brideName} & ${doc.couple.groomName}`;
  const indexable = invitation.visibility === Visibility.PUBLIC;

  return {
    title,
    description: doc.couple.welcomeMessage,
    robots: { index: indexable, follow: indexable },
    openGraph: {
      title,
      description: doc.couple.welcomeMessage,
      url: `${getSiteUrl()}/invite/${slug}`,
    },
  };
}

export default async function PublicInvitePage({ params }: PageProps) {
  const { slug } = await params;

  const invitation = await prisma.invitation.findUnique({
    where: { slug },
    include: {
      events: { orderBy: { sortOrder: "asc" }, where: { visible: true } },
      media: { where: { kind: "photo" }, orderBy: { sortOrder: "asc" } },
    },
  });

  if (!invitation || invitation.status !== InvitationStatus.PUBLISHED) {
    notFound();
  }

  if (invitation.visibility === Visibility.PRIVATE) {
    notFound();
  }

  if (invitation.visibility === Visibility.PASSWORD_PROTECTED) {
    const cookieStore = await cookies();
    const token = cookieStore.get(inviteAccessCookieName(slug))?.value;
    if (!verifyInviteAccess(slug, token)) {
      return (
        <div className="min-h-screen bg-charcoal/5 py-8">
          <InvitePasswordGate slug={slug} />
        </div>
      );
    }
  }

  const document = documentFromInvitation(invitation);
  const canvasLayout = canvasFromSections(invitation.sections, document.design);
  const motionTimeline = motionOrDefault(invitation.sections);
  const motionUploads = motionUploadsFromSections(invitation.sections);
  const coupleLabel =
    document.couple.coupleDisplayName ?? `${document.couple.brideName} & ${document.couple.groomName}`;
  const story = storyOrDefault(invitation.sections, {
    openingText: document.opening.openingText,
    coupleName: coupleLabel,
    date: document.couple.weddingDateDisplay,
    venue: document.couple.venueDisplay,
  });
  const events = invitation.events.map(eventToEditorItem);
  const gallery: GalleryImage[] = invitation.media.map((m) => ({
    id: m.id,
    url: m.url,
    caption: m.caption,
  }));

  return (
    <PublicInvitationView
      document={document}
      canvasLayout={canvasLayout}
      motionTimeline={motionTimeline}
      motionUploads={motionUploads}
      story={story}
      events={events}
      gallery={gallery}
      slug={slug}
    />
  );
}
