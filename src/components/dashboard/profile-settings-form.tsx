"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ProfileSettingsFormProps {
  initial: {
    email: string;
    fullName: string;
    phone: string | null;
    country: string | null;
    preferredLanguage: string;
  };
}

export function ProfileSettingsForm({ initial }: ProfileSettingsFormProps) {
  const [fullName, setFullName] = useState(initial.fullName);
  const [phone, setPhone] = useState(initial.phone ?? "");
  const [country, setCountry] = useState(initial.country ?? "");
  const [preferredLanguage, setPreferredLanguage] = useState(initial.preferredLanguage);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fieldClass =
    "mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        phone: phone || null,
        country: country || null,
        preferredLanguage,
      }),
    });

    setLoading(false);
    setMessage(res.ok ? "Profile saved." : "Could not save profile.");
  }

  return (
    <form onSubmit={onSubmit} className="premium-card max-w-lg space-y-4 p-6">
      <div>
        <label className="text-sm font-medium">Email</label>
        <p className="mt-1 text-sm text-muted">{initial.email}</p>
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="fullName">
          Full name
        </label>
        <input
          id="fullName"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className={fieldClass}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="phone">
          Phone
        </label>
        <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="country">
          Country
        </label>
        <input id="country" value={country} onChange={(e) => setCountry(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="language">
          Preferred language
        </label>
        <select
          id="language"
          value={preferredLanguage}
          onChange={(e) => setPreferredLanguage(e.target.value)}
          className={fieldClass}
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="mr">Marathi</option>
          <option value="gu">Gujarati</option>
          <option value="pa">Punjabi</option>
        </select>
      </div>
      {message ? (
        <p className={`text-sm ${message.includes("saved") ? "text-emerald" : "text-burgundy"}`}>{message}</p>
      ) : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}