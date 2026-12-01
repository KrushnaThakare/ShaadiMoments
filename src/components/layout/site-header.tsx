"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/explore", label: "Explore Designs" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/custom-design", label: "Custom Design" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-champagne/60 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="heading-display text-xl md:text-2xl">Shaadi Moments</span>
          <span className="text-xs tracking-[0.2em] text-muted uppercase">
            Your Wedding. Your Story.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-burgundy",
                pathname === link.href ? "text-burgundy" : "text-charcoal/80",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {session?.user ? (
            <ButtonLink href="/dashboard" size="sm" variant="outline">
              Dashboard
            </ButtonLink>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-charcoal/80 transition-colors hover:text-burgundy"
              >
                Log in
              </Link>
              <ButtonLink href="/register" size="sm">
                Create Your Invitation
              </ButtonLink>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-burgundy lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-champagne/60 bg-ivory px-4 py-6 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-charcoal"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" className="text-base font-medium text-charcoal" onClick={() => setOpen(false)}>
              Log in
            </Link>
            <ButtonLink href="/register" className="w-full text-center">
              Create Your Invitation
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}