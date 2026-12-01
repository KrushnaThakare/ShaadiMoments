import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { InvitationStatus, Visibility } from "@prisma/client";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const invitation = await prisma.invitation.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!invitation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = (await request.json().catch(() => ({}))) as { visibility?: Visibility };
  const visibility = body.visibility ?? invitation.visibility ?? Visibility.PUBLIC;

  const updated = await prisma.invitation.update({
    where: { id },
    data: {
      status: InvitationStatus.PUBLISHED,
      visibility,
      publishedAt: new Date(),
    },
  });

  return NextResponse.json({
    ok: true,
    status: updated.status,
    publicUrl: `/invite/${updated.slug}`,
  });
}