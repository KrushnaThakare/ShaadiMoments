"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

interface InvitationOption {
  id: string;
  title: string;
  slug: string;
}

interface GuestRow {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  notes: string | null;
  createdAt: string;
}

export function GuestListManager({ invitations }: { invitations: InvitationOption[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [invitationId, setInvitationId] = useState(
    searchParams.get("invitationId") ?? invitations[0]?.id ?? "",
  );
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!invitationId) return;
    setLoading(true);
    const res = await fetch(`/api/invitations/${invitationId}/guests`);
    setLoading(false);
    if (!res.ok) return;
    const data = (await res.json()) as { guests: GuestRow[] };
    setGuests(data.guests);
  }, [invitationId]);

  useEffect(() => {
    void load();
  }, [load]);

  function onSelectInvite(id: string) {
    setInvitationId(id);
    const params = new URLSearchParams(searchParams.toString());
    params.set("invitationId", id);
    router.replace(`/dashboard/guests?${params.toString()}`);
  }

  async function onAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const res = await fetch(`/api/invitations/${invitationId}/guests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        notes: fd.get("notes"),
      }),
    });
    setSaving(false);
    if (!res.ok) {
      setError("Could not add guest");
      return;
    }
    e.currentTarget.reset();
    await load();
  }

  async function onDelete(guestId: string) {
    if (!confirm("Remove this guest from the list?")) return;
    await fetch(`/api/invitations/${invitationId}/guests/${guestId}`, { method: "DELETE" });
    await load();
  }

  const field = "mt-1 w-full rounded-lg border border-champagne px-3 py-2 text-sm";

  if (invitations.length === 0) {
    return (
      <div className="premium-card p-8 text-center">
        <p className="text-sm text-muted">Create an invitation to manage a guest list.</p>
        <Link href="/dashboard/invitations/new" className="mt-4 inline-block text-burgundy underline">
          Create invitation
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <label className="block text-sm">
          <span className="text-xs font-medium text-muted">Invitation</span>
          <select
            value={invitationId}
            onChange={(e) => onSelectInvite(e.target.value)}
            className="mt-1 block min-w-[220px] rounded-lg border border-champagne px-3 py-2 text-sm"
          >
            {invitations.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.title}
              </option>
            ))}
          </select>
        </label>
        <a
          href={`/api/invitations/${invitationId}/guests/export`}
          className="inline-flex items-center rounded-lg border border-champagne px-3 py-2 text-sm hover:bg-champagne/30"
        >
          Export CSV
        </a>
      </div>

      <form onSubmit={onAdd} className="premium-card grid gap-3 p-6 sm:grid-cols-2">
        <h2 className="heading-display text-lg sm:col-span-2">Add guest</h2>
        <input name="name" required placeholder="Full name" className={field} />
        <input name="email" type="email" placeholder="Email" className={field} />
        <input name="phone" placeholder="Phone" className={field} />
        <input name="notes" placeholder="Notes" className={field} />
        {error ? <p className="text-sm text-burgundy sm:col-span-2">{error}</p> : null}
        <div className="sm:col-span-2">
          <Button type="submit" disabled={saving}>
            {saving ? "Adding…" : "Add to list"}
          </Button>
        </div>
      </form>

      <div className="premium-card overflow-x-auto">
        {loading ? (
          <p className="p-6 text-sm text-muted">Loading…</p>
        ) : guests.length === 0 ? (
          <p className="p-6 text-sm text-muted">No guests on this list yet.</p>
        ) : (
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-champagne text-xs text-muted">
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Email</th>
                <th className="p-3 font-medium">Phone</th>
                <th className="p-3 font-medium">Notes</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {guests.map((g) => (
                <tr key={g.id} className="border-b border-champagne/60">
                  <td className="p-3 font-medium">{g.name}</td>
                  <td className="p-3 text-xs">{g.email ?? "—"}</td>
                  <td className="p-3 text-xs">{g.phone ?? "—"}</td>
                  <td className="p-3 text-xs text-muted">{g.notes ?? "—"}</td>
                  <td className="p-3">
                    <Button type="button" variant="ghost" size="sm" onClick={() => void onDelete(g.id)}>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}