import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { documentFromInvitation, eventToEditorItem } from "@/lib/invitation/db-mapper";
import { getSiteUrl } from "@/lib/site-url";
import { prisma } from "@/lib/prisma";
import { InvitationStatus } from "@prisma/client";
import type { Metadata } from "next";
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

  return {
    title,
    description: doc.couple.welcomeMessage,
    robots: { index: true, follow: true },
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
    include: { events: { orderBy: { sortOrder: "asc" }, where: { visible: true } } },
  });

  if (!invitation || invitation.status !== InvitationStatus.PUBLISHED) {
    notFound();
  }

  const document = documentFromInvitation(invitation);
  const events = invitation.events.map(eventToEditorItem);

  return (
    <div className="min-h-screen bg-charcoal/5 py-8">
      <InvitationRenderer document={document} events={events} />
    </div>
  );
}