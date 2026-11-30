import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { defaultInvitationDocument } from "@/lib/invitation/defaults";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Wedding invitation`,
    description: `You are invited — ${slug.replace(/-/g, " ")}`,
    robots: { index: false, follow: false },
  };
}

/**
 * Public invitation route — loads persisted invitation by slug in Phase 4.
 */
export default async function PublicInvitePage({ params }: PageProps) {
  const { slug } = await params;
  const doc = {
    ...defaultInvitationDocument,
    couple: {
      ...defaultInvitationDocument.couple,
      brideName: slug.split("-and-")[0] ?? "Couple",
      groomName: slug.split("-and-")[1] ?? "",
    },
  };

  return (
    <div className="min-h-screen bg-charcoal/5 py-8">
      <InvitationRenderer document={doc} />
      <p className="mx-auto mt-6 max-w-md text-center text-xs text-muted">
        Demo preview for slug <strong>{slug}</strong>. Published data loads from the database in Phase 4.
      </p>
    </div>
  );
}