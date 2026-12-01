import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import { InvitationStatus } from "@prisma/client";
import Link from "next/link";

export const metadata = { title: "Dashboard" };

export default async function DashboardOverviewPage() {
  const user = await requireUser();

  const [total, published, draft, rsvpCount] = await Promise.all([
    prisma.invitation.count({ where: { userId: user.id } }),
    prisma.invitation.count({
      where: { userId: user.id, status: InvitationStatus.PUBLISHED },
    }),
    prisma.invitation.count({
      where: { userId: user.id, status: InvitationStatus.DRAFT },
    }),
    prisma.rsvpResponse.count({
      where: { invitation: { userId: user.id } },
    }),
  ]);

  const stats = [
    { label: "Total invitations", value: total },
    { label: "Published", value: published },
    { label: "Draft", value: draft },
    { label: "RSVP responses", value: rsvpCount },
  ];

  return (
    <div>
      <h1 className="heading-display text-3xl">
        Hello, {user.profile?.fullName ?? "there"}
      </h1>
      <p className="mt-2 text-sm text-muted">Your celebration command center</p>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="premium-card p-5">
            <dt className="text-xs font-medium tracking-wide text-muted uppercase">{s.label}</dt>
            <dd className="heading-display mt-2 text-2xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8">
        <Link href="/dashboard/invitations/new" className="text-burgundy hover:underline">
          Create a new invitation →
        </Link>
      </p>
    </div>
  );
}