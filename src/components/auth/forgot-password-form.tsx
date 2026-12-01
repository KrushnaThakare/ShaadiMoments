"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ForgotPasswordForm() {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <form
      className="premium-card mt-8 space-y-4 p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get("email");
        const res = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = (await res.json()) as { message?: string };
        setMessage(data.message ?? "Request received.");
      }}
    >
      <div>
        <label className="text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm"
        />
      </div>
      <Button type="submit" className="w-full">
        Send reset link
      </Button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </form>
  );
}