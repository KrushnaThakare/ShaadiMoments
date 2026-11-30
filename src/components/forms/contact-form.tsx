"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="premium-card mt-10 space-y-5 p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <Field label="Name" name="name" />
      <Field label="Email" name="email" type="email" />
      <div>
        <label className="text-sm font-medium" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm"
        />
      </div>
      <Button type="submit">Send message</Button>
      {sent ? (
        <p className="text-sm text-emerald">
          Message captured locally in this phase. Email provider wiring arrives in Phase 8.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm"
      />
    </div>
  );
}