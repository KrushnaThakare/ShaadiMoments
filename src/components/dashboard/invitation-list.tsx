"use client";

import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export interface InvitationListItem {
  id: string;
  slug: string;
  title: string;
  status: string;
  updatedAt: string;
  weddingDate: string | null;
  couple: unknown;
}

export function InvitationList({ invitations }: { invitations: InvitationListItem[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function onDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    await fetch(`/api/invitations/${id}`, { method: "DELETE" });
    setDeletingId(null);
    router.refresh();
  }

  if (invitations.length === 0) {
    return (
      <div className="premium-card p-8 text-center">
        <p className="text-charcoal/80">No invitations yet.</p>
        <ButtonLink href="/dashboard/invitations/new" className="mt-4">
          Create your first invitation
        </ButtonLink>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {invitations.map((inv) => {
        const couple = inv.couple as { brideName?: string; groomName?: string } | null;
        return (
          <li key={inv.id} className="premium-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">{inv.status}</p>
              <h2 className="heading-display text-xl">{inv.title}</h2>
              <p className="text-sm text-charcoal/75">
                {couple?.brideName && couple?.groomName
                  ? `${couple.brideName} & ${couple.groomName}`
                  : `/${inv.slug}`}
              </p>
              <p className="mt-1 text-xs text-muted">
                Updated {new Date(inv.updatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/dashboard/invitations/${inv.id}/edit`}
                className="rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-white hover:bg-burgundy/90"
              >
                Edit
              </Link>
              <Link
                href={`/dashboard/rsvp?invitationId=${inv.id}`}
                className="rounded-full border border-champagne px-4 py-2 text-xs font-medium"
              >
                RSVPs
              </Link>
              {inv.status === "PUBLISHED" ? (
                <Link
                  href={`/invite/${inv.slug}`}
                  className="rounded-full border border-champagne px-4 py-2 text-xs font-medium"
                  target="_blank"
                >
                  View live
                </Link>
              ) : (
                <span className="rounded-full border border-dashed border-champagne px-4 py-2 text-xs text-muted">
                  Publish to share
                </span>
              )}
              <button
                type="button"
                disabled={deletingId === inv.id}
                onClick={() => onDelete(inv.id, inv.title)}
                className="rounded-full border border-burgundy/40 px-4 py-2 text-xs font-medium text-burgundy"
              >
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}