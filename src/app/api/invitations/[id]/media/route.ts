import { auth } from "@/auth";
import { saveInvitationAudio, saveInvitationImage, saveInvitationMotionVideo } from "@/lib/storage";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const owned = await prisma.invitation.findFirst({
    where: { id, userId: session.user.id },
    select: { id: true },
  });
  if (!owned) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const media = await prisma.invitationMedia.findMany({
    where: { invitationId: id },
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json({ media });
}

export async function POST(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const owned = await prisma.invitation.findFirst({
    where: { id, userId: session.user.id },
    select: { id: true },
  });
  if (!owned) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const formData = await request.formData();
  const file = formData.get("file");
  const kind = String(formData.get("kind") ?? "photo");
  const caption = formData.get("caption");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File required" }, { status: 400 });
  }

  try {
    const saved =
      kind === "audio"
        ? await saveInvitationAudio(id, file)
        : kind === "motion"
          ? await saveInvitationMotionVideo(id, file)
          : await saveInvitationImage(id, file);
    const count = await prisma.invitationMedia.count({ where: { invitationId: id } });

    const media = await prisma.invitationMedia.create({
      data: {
        invitationId: id,
        kind,
        url: saved.url,
        caption: caption ? String(caption) : null,
        sortOrder: count,
        metadata: saved.metadata
          ? (saved.metadata as Prisma.InputJsonValue)
          : undefined,
      },
    });

    await prisma.invitation.update({
      where: { id },
      data: { lastSavedAt: new Date() },
    });

    return NextResponse.json({
      ok: true,
      media,
      warning: saved.storageWarning,
      storage: saved.metadata?.provider ?? "unknown",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}