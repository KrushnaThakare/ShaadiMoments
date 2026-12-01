import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string; mediaId: string }>;
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, mediaId } = await params;

  const media = await prisma.invitationMedia.findFirst({
    where: {
      id: mediaId,
      invitationId: id,
      invitation: { userId: session.user.id },
    },
  });

  if (!media) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.invitationMedia.delete({ where: { id: mediaId } });

  return NextResponse.json({ ok: true });
}