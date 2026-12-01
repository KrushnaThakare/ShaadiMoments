"use client";

import { Button } from "@/components/ui/button";
import type { EditorEventItem } from "@/lib/invitation/types";
import { useState } from "react";

const CATEGORIES = [
  "Engagement",
  "Mehendi",
  "Haldi",
  "Sangeet",
  "Wedding Ceremony",
  "Reception",
  "Custom Event",
];

interface EventsPanelProps {
  invitationId: string;
  events: EditorEventItem[];
  onRefresh: () => Promise<void>;
}

export function EventsPanel({ invitationId, events, onRefresh }: EventsPanelProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Wedding Ceremony");
  const [venueName, setVenueName] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function addEvent() {
    if (!name.trim()) return;
    setLoading(true);
    await fetch(`/api/invitations/${invitationId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        category,
        venueName: venueName || null,
        mapsUrl: mapsUrl || null,
      }),
    });
    setName("");
    setVenueName("");
    setMapsUrl("");
    setLoading(false);
    await onRefresh();
  }

  async function removeEvent(eventId: string) {
    if (!confirm("Remove this event?")) return;
    await fetch(`/api/invitations/${invitationId}/events/${eventId}`, { method: "DELETE" });
    await onRefresh();
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {events.map((ev) => (
          <li
            key={ev.id}
            className="flex items-start justify-between gap-2 rounded-lg border border-champagne/60 p-2 text-sm"
          >
            <div>
              <p className="font-medium">{ev.name}</p>
              <p className="text-xs text-muted">{ev.category ?? "Event"}</p>
            </div>
            <button
              type="button"
              onClick={() => removeEvent(ev.id)}
              className="text-xs text-burgundy"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="space-y-2 border-t border-champagne pt-4">
        <input
          placeholder="Event name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          placeholder="Venue name"
          value={venueName}
          onChange={(e) => setVenueName(e.target.value)}
          className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
        />
        <input
          placeholder="Google Maps link (optional)"
          value={mapsUrl}
          onChange={(e) => setMapsUrl(e.target.value)}
          className="w-full rounded-lg border border-champagne px-2 py-1.5 text-sm"
        />
        <Button type="button" size="sm" onClick={addEvent} disabled={loading}>
          Add event
        </Button>
      </div>
    </div>
  );
}