import { auth } from "@/auth";
import { getOwnedInvitation } from "@/lib/invitation-access";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string; rsvpId: string }>;
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, rsvpId } = await params;
  const owned = await getOwnedInvitation(id, session.user.id);
  if (!owned) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const row = await prisma.rsvpResponse.findFirst({
    where: { id: rsvpId, invitationId: id },
  });
  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.rsvpResponse.delete({ where: { id: rsvpId } });
  return NextResponse.json({ ok: true });
}