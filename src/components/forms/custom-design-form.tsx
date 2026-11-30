"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CustomDesignForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage(null);
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/enquiries/custom-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Could not submit. Configure DATABASE_URL and run migrations.");
        return;
      }
      setStatus("done");
      setMessage("Thank you. Our team will contact you shortly.");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or email support.");
    }
  }

  const fieldClass =
    "mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-gold";

  return (
    <form onSubmit={onSubmit} className="premium-card mt-10 space-y-5 p-8">
      <FormField label="Full name" name="customerName" required className={fieldClass} />
      <FormField label="Email" name="email" type="email" required className={fieldClass} />
      <FormField label="Phone" name="phone" className={fieldClass} />
      <FormField label="Wedding date" name="weddingDate" type="date" className={fieldClass} />
      <FormField label="Wedding location" name="weddingLocation" className={fieldClass} />
      <FormField label="Preferred style" name="preferredStyle" className={fieldClass} />
      <FormField label="Budget (INR)" name="budget" type="number" className={fieldClass} />
      <div>
        <label className="text-sm font-medium" htmlFor="requirements">
          Requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          className={fieldClass}
          required
        />
      </div>
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Submit enquiry"}
      </Button>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-burgundy" : "text-emerald"}`}>{message}</p>
      ) : null}
    </form>
  );
}

function FormField({
  label,
  name,
  className,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  className: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input id={name} name={name} type={type} required={required} className={className} />
    </div>
  );
}