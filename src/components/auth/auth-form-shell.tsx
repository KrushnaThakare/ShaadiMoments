"use client";

import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

interface AuthFormShellProps {
  title: string;
  subtitle: string;
  actionLabel: string;
  alternate?: ReactNode;
  children?: ReactNode;
}

export function AuthFormShell({
  title,
  subtitle,
  actionLabel,
  alternate,
  children,
}: AuthFormShellProps) {
  const inputClass =
    "mt-1 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-gold";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="heading-display text-center text-3xl">{title}</h1>
      <p className="mt-3 text-center text-sm text-muted">{subtitle}</p>
      <form
        className="premium-card mt-8 space-y-4 p-8"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        {actionLabel === "Sign up" ? (
          <div>
            <label className="text-sm font-medium" htmlFor="fullName">
              Full name
            </label>
            <input id="fullName" name="fullName" className={inputClass} required />
          </div>
        ) : null}
        <div>
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className={inputClass} required />
        </div>
        {actionLabel !== "Send reset link" ? (
          <div>
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <input id="password" name="password" type="password" className={inputClass} required />
          </div>
        ) : null}
        {children}
        <Button type="submit" className="w-full">
          {actionLabel}
        </Button>
      </form>
      {alternate}
    </div>
  );
}