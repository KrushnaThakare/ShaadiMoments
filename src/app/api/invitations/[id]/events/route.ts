import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ id: string }>;
}

const eventSchema = z.object({
  name: z.string().min(1).max(120),
  category: z.string().max(80).optional(),
  eventDate: z.string().datetime().optional().nullable(),
  startTime: z.string().max(20).optional().nullable(),
  venueName: z.string().max(200).optional().nullable(),
  address: z.string().max(500).optional().nullable(),
  mapsUrl: z.string().url().max(500).optional().nullable().or(z.literal("")),
  visible: z.boolean().optional(),
});

async function assertOwner(invitationId: string, userId: string) {
  return prisma.invitation.findFirst({
    where: { id: invitationId, userId },
    select: { id: true },
  });
}

export async function GET(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const owned = await assertOwner(id, session.user.id);
  if (!owned) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const events = await prisma.invitationEvent.findMany({
    where: { invitationId: id },
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json({ events });
}

export async function POST(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const owned = await assertOwner(id, session.user.id);
  if (!owned) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const json = await request.json().catch(() => null);
  const parsed = eventSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const count = await prisma.invitationEvent.count({ where: { invitationId: id } });
  const data = parsed.data;

  const event = await prisma.invitationEvent.create({
    data: {
      invitationId: id,
      name: data.name,
      category: data.category ?? null,
      eventDate: data.eventDate ? new Date(data.eventDate) : null,
      startTime: data.startTime ?? null,
      venueName: data.venueName ?? null,
      address: data.address ?? null,
      mapsUrl: data.mapsUrl?.trim() || null,
      visible: data.visible ?? true,
      sortOrder: count,
    },
  });

  await prisma.invitation.update({
    where: { id },
    data: { lastSavedAt: new Date() },
  });

  return NextResponse.json({ ok: true, event });
}