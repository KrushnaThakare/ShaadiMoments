"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PublicRsvpFormProps {
  slug: string;
}

export function PublicRsvpForm({ slug }: PublicRsvpFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const fd = new FormData(e.currentTarget);
    const res = await fetch(`/api/invite/${slug}/rsvp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guestName: fd.get("guestName"),
        email: fd.get("email") || undefined,
        attendance: fd.get("attendance"),
        attendeeCount: Number(fd.get("attendeeCount") || 1),
        mealPreference: fd.get("mealPreference") || undefined,
        personalMessage: fd.get("personalMessage") || undefined,
      }),
    });

    const data = (await res.json()) as { message?: string; error?: string };
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Could not submit RSVP.");
      return;
    }
    setMessage(data.message ?? "Thank you!");
    e.currentTarget.reset();
  }

  const field = "mt-1 w-full rounded-lg border border-champagne px-3 py-2 text-sm";

  return (
    <form id="rsvp" onSubmit={onSubmit} className="mx-auto mt-12 max-w-md space-y-3 border-t pt-8">
      <h2 className="heading-display text-center text-2xl">RSVP</h2>
      <input name="guestName" required placeholder="Your name" className={field} />
      <input name="email" type="email" placeholder="Email (optional)" className={field} />
      <select name="attendance" required className={field} defaultValue="ATTENDING">
        <option value="ATTENDING">Joyfully attending</option>
        <option value="NOT_ATTENDING">Unable to attend</option>
        <option value="MAYBE">Maybe</option>
      </select>
      <input
        name="attendeeCount"
        type="number"
        min={1}
        max={10}
        defaultValue={1}
        placeholder="Guests"
        className={field}
      />
      <input name="mealPreference" placeholder="Meal preference" className={field} />
      <textarea name="personalMessage" rows={2} placeholder="Message for the couple" className={field} />
      {error ? <p className="text-sm text-burgundy">{error}</p> : null}
      {message ? <p className="text-sm text-emerald">{message}</p> : null}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Sending…" : "Submit RSVP"}
      </Button>
    </form>
  );
}