import { EditorShell } from "@/components/editor/editor-shell";
import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  return { title: `Edit invitation ${id.slice(0, 8)}` };
}

export default async function EditInvitationPage({ params }: PageProps) {
  const user = await requireUser();
  const { id } = await params;

  const invitation = await prisma.invitation.findFirst({
    where: { id, userId: user.id },
  });

  if (!invitation) notFound();

  return (
    <div>
      <p className="text-xs text-muted">
        Slug: <span className="font-mono">{invitation.slug}</span> · Status: {invitation.status}
      </p>
      <EditorShell mode="edit" />
    </div>
  );
}