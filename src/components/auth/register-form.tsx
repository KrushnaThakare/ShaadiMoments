"use client";

import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const inputClass =
    "mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-gold";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: form.get("fullName"),
        email: form.get("email"),
        password: form.get("password"),
        country: form.get("country") || undefined,
      }),
    });

    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setLoading(false);
      setError(data.error ?? "Could not register.");
      return;
    }

    const signInResult = await signIn("credentials", {
      email: String(form.get("email")),
      password: String(form.get("password")),
      redirect: false,
    });

    setLoading(false);
    if (signInResult?.error) {
      router.push("/login");
      return;
    }

    const dest = templateSlug
      ? `/dashboard/invitations/new?template=${encodeURIComponent(templateSlug)}`
      : "/dashboard";
    router.push(dest);
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="heading-display text-center text-3xl">Create your account</h1>
      <p className="mt-3 text-center text-sm text-muted">
        One account can host multiple invitations for your celebration.
      </p>
      <form onSubmit={onSubmit} className="premium-card mt-8 space-y-4 p-8">
        <div>
          <label className="text-sm font-medium" htmlFor="fullName">
            Full name
          </label>
          <input id="fullName" name="fullName" className={inputClass} required autoComplete="name" />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className={inputClass} required autoComplete="email" />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className={inputClass}
            required
            minLength={8}
            autoComplete="new-password"
          />
          <p className="mt-1 text-xs text-muted">At least 8 characters</p>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="country">
            Country (optional)
          </label>
          <input id="country" name="country" className={inputClass} autoComplete="country-name" />
        </div>
        {error ? <p className="text-sm text-burgundy">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating…" : "Sign up"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-burgundy hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}