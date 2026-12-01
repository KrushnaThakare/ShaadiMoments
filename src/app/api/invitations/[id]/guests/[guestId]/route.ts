import { auth } from "@/auth";
import { getOwnedInvitation } from "@/lib/invitation-access";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ id: string; guestId: string }>;
}

const patchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  email: z.string().email().optional().or(z.literal("")).optional(),
  phone: z.string().max(20).optional(),
  notes: z.string().max(500).optional(),
});

export async function PATCH(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, guestId } = await params;
  const owned = await getOwnedInvitation(id, session.user.id);
  if (!owned) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const existing = await prisma.guestListEntry.findFirst({
    where: { id: guestId, invitationId: id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const json = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const guest = await prisma.guestListEntry.update({
    where: { id: guestId },
    data: {
      name: data.name ?? existing.name,
      email: data.email !== undefined ? data.email?.trim() || null : existing.email,
      phone: data.phone !== undefined ? data.phone?.trim() || null : existing.phone,
      notes: data.notes !== undefined ? data.notes?.trim() || null : existing.notes,
    },
  });

  return NextResponse.json({ ok: true, guest });
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, guestId } = await params;
  const owned = await getOwnedInvitation(id, session.user.id);
  if (!owned) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const existing = await prisma.guestListEntry.findFirst({
    where: { id: guestId, invitationId: id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.guestListEntry.delete({ where: { id: guestId } });
  return NextResponse.json({ ok: true });
}