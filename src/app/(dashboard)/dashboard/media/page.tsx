import { isLocalInviteImageUrl } from "@/lib/image-url";
import { requireUser } from "@/lib/auth-server";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Media Library" };

export default async function MediaPage() {
  const user = await requireUser();

  const media = await prisma.invitationMedia.findMany({
    where: { invitation: { userId: user.id } },
    include: {
      invitation: { select: { id: true, title: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 60,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">Media library</h1>
        <p className="text-sm text-muted">
          Photos uploaded per invitation. Upload more from each invitation&apos;s editor → Media panel.
        </p>
      </div>

      {media.length === 0 ? (
        <p className="text-sm text-muted">No uploads yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((item) => (
            <article key={item.id} className="premium-card overflow-hidden p-3">
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={item.url}
                  alt={item.caption ?? item.invitation.title}
                  fill
                  className="object-cover"
                  unoptimized={isLocalInviteImageUrl(item.url)}
                  sizes="(max-width: 768px) 100vw, 240px"
                />
              </div>
              <p className="mt-2 text-sm font-medium">{item.invitation.title}</p>
              <Link
                href={`/dashboard/invitations/${item.invitation.id}/edit`}
                className="text-xs text-burgundy underline"
              >
                Edit invitation
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}