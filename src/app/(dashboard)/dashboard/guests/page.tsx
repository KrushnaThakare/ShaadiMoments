import { GuestListManager } from "@/components/dashboard/guest-list-manager";
import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export const metadata = { title: "Guest List" };

export default async function GuestsPage() {
  const user = await requireUser();

  const invitations = await prisma.invitation.findMany({
    where: { userId: user.id },
    select: { id: true, title: true, slug: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">Guest list</h1>
        <p className="text-sm text-muted">
          Maintain your invite list for each celebration. This is separate from public RSVP responses.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <GuestListManager invitations={invitations} />
      </Suspense>
    </div>
  );
}