import { RsvpManager } from "@/components/dashboard/rsvp-manager";
import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export const metadata = { title: "RSVP Management" };

export default async function RsvpPage() {
  const user = await requireUser();

  const invitations = await prisma.invitation.findMany({
    where: { userId: user.id },
    select: { id: true, title: true, slug: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">RSVP management</h1>
        <p className="text-sm text-muted">
          Review guest responses, filter by attendance, and export to CSV.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <RsvpManager invitations={invitations} />
      </Suspense>
    </div>
  );
}