import { EditorShell } from "@/components/editor/editor-shell";
import { requireUser } from "@/lib/auth-server";
import { canvasOrDefault } from "@/lib/invitation/canvas-mapper";
import { motionOrDefault } from "@/lib/motion/motion-mapper";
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
  const initialCanvas = canvasOrDefault(invitation.sections, document.design);
  const initialMotion = motionOrDefault(invitation.sections);

  return (
    <div>
      <EditorShell
        invitationId={invitation.id}
        initialTitle={invitation.title}
        initialSlug={invitation.slug}
        initialVisibility={invitation.visibility}
        initialDocument={document}
        initialEvents={events}
        initialCanvas={initialCanvas}
        initialMotion={initialMotion}
        initialStatus={invitation.status}
      />
    </div>
  );
}