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

interface RsvpRow {
  id: string;
  guestName: string;
  email: string | null;
  phone: string | null;
  attendance: string;
  attendeeCount: number;
  mealPreference: string | null;
  dietaryNotes: string | null;
  personalMessage: string | null;
  createdAt: string;
}

interface Stats {
  total: number;
  attending: number;
  notAttending: number;
  maybe: number;
  guestHeadcount: number;
}

export function RsvpManager({ invitations }: { invitations: InvitationOption[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [invitationId, setInvitationId] = useState(
    searchParams.get("invitationId") ?? invitations[0]?.id ?? "",
  );
  const [rows, setRows] = useState<RsvpRow[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "ATTENDING" | "NOT_ATTENDING" | "MAYBE">("ALL");

  const load = useCallback(async () => {
    if (!invitationId) return;
    setLoading(true);
    const res = await fetch(`/api/invitations/${invitationId}/rsvps`);
    setLoading(false);
    if (!res.ok) return;
    const data = (await res.json()) as { responses: RsvpRow[]; stats: Stats };
    setRows(data.responses);
    setStats(data.stats);
  }, [invitationId]);

  useEffect(() => {
    void load();
  }, [load]);

  function onSelectInvite(id: string) {
    setInvitationId(id);
    const params = new URLSearchParams(searchParams.toString());
    params.set("invitationId", id);
    router.replace(`/dashboard/rsvp?${params.toString()}`);
  }

  async function onDelete(rsvpId: string) {
    if (!confirm("Remove this RSVP response?")) return;
    await fetch(`/api/invitations/${invitationId}/rsvps/${rsvpId}`, { method: "DELETE" });
    await load();
  }

  const filtered =
    filter === "ALL" ? rows : rows.filter((r) => r.attendance === filter);

  const selected = invitations.find((i) => i.id === invitationId);

  if (invitations.length === 0) {
    return (
      <div className="premium-card p-8 text-center">
        <p className="text-sm text-muted">Create an invitation to collect RSVPs.</p>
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
        {selected ? (
          <div className="flex flex-wrap gap-2">
            <a
              href={`/api/invitations/${invitationId}/rsvps/export`}
              className="inline-flex items-center rounded-lg border border-champagne px-3 py-2 text-sm hover:bg-champagne/30"
            >
              Export CSV
            </a>
            <Link
              href={`/dashboard/invitations/${invitationId}/edit`}
              className="inline-flex items-center rounded-lg border border-champagne px-3 py-2 text-sm hover:bg-champagne/30"
            >
              RSVP settings
            </Link>
          </div>
        ) : null}
      </div>

      {stats ? (
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Responses", value: stats.total },
            { label: "Attending", value: stats.attending },
            { label: "Not attending", value: stats.notAttending },
            { label: "Maybe", value: stats.maybe },
            { label: "Guest headcount", value: stats.guestHeadcount },
          ].map((s) => (
            <div key={s.label} className="premium-card p-4">
              <dt className="text-xs text-muted uppercase">{s.label}</dt>
              <dd className="heading-display text-xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {(["ALL", "ATTENDING", "NOT_ATTENDING", "MAYBE"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              filter === f ? "bg-burgundy text-white" : "border border-champagne"
            }`}
          >
            {f === "ALL" ? "All" : f.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="premium-card overflow-x-auto">
        {loading ? (
          <p className="p-6 text-sm text-muted">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-sm text-muted">No RSVP responses yet.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-champagne text-xs text-muted">
                <th className="p-3 font-medium">Guest</th>
                <th className="p-3 font-medium">Contact</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">#</th>
                <th className="p-3 font-medium">Meal / notes</th>
                <th className="p-3 font-medium">Submitted</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-champagne/60">
                  <td className="p-3 font-medium">{r.guestName}</td>
                  <td className="p-3 text-xs text-charcoal/80">
                    {r.email ? <div>{r.email}</div> : null}
                    {r.phone ? <div>{r.phone}</div> : null}
                  </td>
                  <td className="p-3">{r.attendance.replace("_", " ")}</td>
                  <td className="p-3">{r.attendeeCount}</td>
                  <td className="p-3 text-xs">
                    {r.mealPreference ?? "—"}
                    {r.dietaryNotes ? <span className="text-muted"> · {r.dietaryNotes}</span> : null}
                    {r.personalMessage ? (
                      <p className="mt-1 italic text-muted">&ldquo;{r.personalMessage}&rdquo;</p>
                    ) : null}
                  </td>
                  <td className="p-3 text-xs text-muted">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                  <td className="p-3">
                    <Button type="button" variant="ghost" size="sm" onClick={() => void onDelete(r.id)}>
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