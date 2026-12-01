import { EditorShell } from "@/components/editor/editor-shell";
import { requireUser } from "@/lib/auth-server";
import { documentFromInvitation, eventToEditorItem } from "@/lib/invitation/db-mapper";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditInvitationPage({ params }: PageProps) {
  const user = await requireUser();
  const { id } = await params;

  const invitation = await prisma.invitation.findFirst({
    where: { id, userId: user.id },
    include: { events: { orderBy: { sortOrder: "asc" } } },
  });

  if (!invitation) notFound();

  const document = documentFromInvitation(invitation);
  const events = invitation.events.map(eventToEditorItem);

  return (
    <div>
      <p className="mb-2 text-xs text-muted">
        Slug: <span className="font-mono">/invite/{invitation.slug}</span>
      </p>
      <EditorShell
        invitationId={invitation.id}
        slug={invitation.slug}
        initialTitle={invitation.title}
        initialDocument={document}
        initialEvents={events}
        initialStatus={invitation.status}
      />
    </div>
  );
}