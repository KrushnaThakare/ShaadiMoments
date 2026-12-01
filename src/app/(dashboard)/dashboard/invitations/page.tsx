import { InvitationList } from "@/components/dashboard/invitation-list";
import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "My Invitations" };

export default async function InvitationsListPage() {
  const user = await requireUser();

  const rows = await prisma.invitation.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      status: true,
      updatedAt: true,
      weddingDate: true,
      couple: true,
    },
  });

  const invitations = rows.map((r) => ({
    ...r,
    updatedAt: r.updatedAt.toISOString(),
    weddingDate: r.weddingDate?.toISOString() ?? null,
  }));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading-display text-3xl">My invitations</h1>
        <ButtonLink href="/dashboard/invitations/new" size="sm">
          Create invitation
        </ButtonLink>
      </div>
      <div className="mt-8">
        <InvitationList invitations={invitations} />
      </div>
    </div>
  );
}