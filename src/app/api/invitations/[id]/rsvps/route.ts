import { auth } from "@/auth";
import { getOwnedInvitation } from "@/lib/invitation-access";
import { prisma } from "@/lib/prisma";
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
  const owned = await getOwnedInvitation(id, session.user.id);
  if (!owned) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const responses = await prisma.rsvpResponse.findMany({
    where: { invitationId: id },
    orderBy: { createdAt: "desc" },
  });

  const attending = responses.filter((r) => r.attendance === "ATTENDING");
  const notAttending = responses.filter((r) => r.attendance === "NOT_ATTENDING");
  const maybe = responses.filter((r) => r.attendance === "MAYBE");
  const guestHeadcount = attending.reduce((sum, r) => sum + r.attendeeCount, 0);

  return NextResponse.json({
    responses,
    stats: {
      total: responses.length,
      attending: attending.length,
      notAttending: notAttending.length,
      maybe: maybe.length,
      guestHeadcount,
    },
  });
}