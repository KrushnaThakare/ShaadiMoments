import { auth } from "@/auth";
import { toCsv } from "@/lib/csv";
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
    orderBy: { createdAt: "asc" },
  });

  const headers = [
    "Guest name",
    "Email",
    "Phone",
    "Attendance",
    "Attendee count",
    "Meal preference",
    "Dietary notes",
    "Message",
    "Submitted at",
  ];

  const rows = responses.map((r) => [
    r.guestName,
    r.email ?? "",
    r.phone ?? "",
    r.attendance,
    String(r.attendeeCount),
    r.mealPreference ?? "",
    r.dietaryNotes ?? "",
    r.personalMessage ?? "",
    r.createdAt.toISOString(),
  ]);

  const csv = toCsv(headers, rows);
  const filename = `rsvp-${owned.slug}-${new Date().toISOString().slice(0, 10)}.csv`;

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}