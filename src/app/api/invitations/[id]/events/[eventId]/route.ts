import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ id: string; eventId: string }>;
}

const patchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  category: z.string().max(80).optional().nullable(),
  eventDate: z.string().datetime().optional().nullable(),
  startTime: z.string().max(20).optional().nullable(),
  venueName: z.string().max(200).optional().nullable(),
  address: z.string().max(500).optional().nullable(),
  mapsUrl: z.string().url().max(500).optional().nullable().or(z.literal("")),
  visible: z.boolean().optional(),
});

async function ownedEvent(invitationId: string, eventId: string, userId: string) {
  return prisma.invitationEvent.findFirst({
    where: { id: eventId, invitationId, invitation: { userId } },
  });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, eventId } = await params;
  const existing = await ownedEvent(id, eventId, session.user.id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const json = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const event = await prisma.invitationEvent.update({
    where: { id: eventId },
    data: {
      name: data.name ?? undefined,
      category: data.category === undefined ? undefined : data.category,
      eventDate:
        data.eventDate === undefined
          ? undefined
          : data.eventDate
            ? new Date(data.eventDate)
            : null,
      startTime: data.startTime === undefined ? undefined : data.startTime,
      venueName: data.venueName === undefined ? undefined : data.venueName,
      address: data.address === undefined ? undefined : data.address,
      mapsUrl:
        data.mapsUrl === undefined
          ? undefined
          : data.mapsUrl?.trim()
            ? data.mapsUrl.trim()
            : null,
      visible: data.visible ?? undefined,
    },
  });

  await prisma.invitation.update({
    where: { id },
    data: { lastSavedAt: new Date() },
  });

  return NextResponse.json({ ok: true, event });
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, eventId } = await params;
  const existing = await ownedEvent(id, eventId, session.user.id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.invitationEvent.delete({ where: { id: eventId } });
  await prisma.invitation.update({
    where: { id },
    data: { lastSavedAt: new Date() },
  });

  return NextResponse.json({ ok: true });
}