"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function InvitePasswordGate({ slug }: { slug: string }) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const password = new FormData(e.currentTarget).get("password");

    const res = await fetch(`/api/invite/${slug}/unlock`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Incorrect password");
      return;
    }
    window.location.reload();
  }

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-4">
      <h1 className="heading-display text-center text-2xl">This invitation is private</h1>
      <p className="mt-2 text-center text-sm text-muted">Enter the password from your hosts.</p>
      <form onSubmit={onSubmit} className="premium-card mt-8 space-y-4 p-8">
        <input
          name="password"
          type="password"
          required
          className="w-full rounded-lg border border-champagne px-3 py-2 text-sm"
          autoComplete="current-password"
        />
        {error ? <p className="text-sm text-burgundy">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Checking…" : "View invitation"}
        </Button>
      </form>
    </div>
  );
}