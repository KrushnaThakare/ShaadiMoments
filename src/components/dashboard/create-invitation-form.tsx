"use client";

import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function CreateInvitationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateFromUrl = searchParams.get("template");
  const [title, setTitle] = useState("Our Wedding");
  const [templateSlug, setTemplateSlug] = useState(templateFromUrl ?? "maharani-gold");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/invitations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, templateSlug }),
    });

    const data = (await res.json()) as { invitation?: { id: string }; error?: string };
    setLoading(false);

    if (!res.ok || !data.invitation) {
      setError(data.error ?? "Could not create invitation.");
      return;
    }

    router.push(`/dashboard/invitations/${data.invitation.id}/edit`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="premium-card max-w-lg space-y-4 p-6">
      <h2 className="heading-display text-xl">Start a new invitation</h2>
      <div>
        <label className="text-sm font-medium" htmlFor="title">
          Invitation title
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full rounded-lg border border-champagne px-3 py-2 text-sm"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="templateSlug">
          Template
        </label>
        <input
          id="templateSlug"
          value={templateSlug}
          onChange={(e) => setTemplateSlug(e.target.value)}
          className="mt-1 w-full rounded-lg border border-champagne px-3 py-2 text-sm"
        />
        <p className="mt-1 text-xs text-muted">Slug from Explore gallery, e.g. maharani-gold</p>
      </div>
      {error ? <p className="text-sm text-burgundy">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Creating…" : "Create & open editor"}
      </Button>
    </form>
  );
}