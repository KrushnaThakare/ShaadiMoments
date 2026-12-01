import { inviteAccessCookieName, verifyInviteAccess } from "@/lib/invite-access";
import { prisma } from "@/lib/prisma";
import { InvitationStatus, RsvpAttendance, Visibility } from "@prisma/client";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

const schema = z.object({
  guestName: z.string().min(1).max(120),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(20).optional(),
  attendance: z.enum(["ATTENDING", "NOT_ATTENDING", "MAYBE"]),
  attendeeCount: z.number().int().min(1).max(20).optional(),
  mealPreference: z.string().max(80).optional(),
  dietaryNotes: z.string().max(300).optional(),
  personalMessage: z.string().max(500).optional(),
});

export async function POST(request: Request, { params }: RouteParams) {
  const { slug } = await params;

  const invitation = await prisma.invitation.findUnique({
    where: { slug },
    select: { id: true, status: true, settings: true, visibility: true },
  });

  if (!invitation || invitation.status !== InvitationStatus.PUBLISHED) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (invitation.visibility === Visibility.PASSWORD_PROTECTED) {
    const cookieStore = await cookies();
    const token = cookieStore.get(inviteAccessCookieName(slug))?.value;
    if (!verifyInviteAccess(slug, token)) {
      return NextResponse.json({ error: "Password required" }, { status: 403 });
    }
  }

  const settings = invitation.settings as { rsvpEnabled?: boolean };
  if (settings.rsvpEnabled === false) {
    return NextResponse.json({ error: "RSVP is disabled" }, { status: 403 });
  }

  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const email = data.email?.trim() || null;

  if (email) {
    const dup = await prisma.rsvpResponse.findFirst({
      where: { invitationId: invitation.id, email },
    });
    if (dup) {
      return NextResponse.json({ error: "An RSVP with this email already exists." }, { status: 409 });
    }
  }

  await prisma.rsvpResponse.create({
    data: {
      invitationId: invitation.id,
      guestName: data.guestName,
      email,
      phone: data.phone ?? null,
      attendance: data.attendance as RsvpAttendance,
      attendeeCount: data.attendeeCount ?? 1,
      mealPreference: data.mealPreference ?? null,
      dietaryNotes: data.dietaryNotes ?? null,
      personalMessage: data.personalMessage ?? null,
    },
  });

  return NextResponse.json({ ok: true, message: "Thank you! Your response has been recorded." });
}