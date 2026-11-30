import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/invitations", label: "My Invitations" },
  { href: "/dashboard/invitations/new", label: "Create Invitation" },
  { href: "/dashboard/rsvp", label: "RSVP Management" },
  { href: "/dashboard/guests", label: "Guest List" },
  { href: "/dashboard/media", label: "Media Library" },
  { href: "/dashboard/orders", label: "Orders" },
  { href: "/dashboard/ai", label: "AI Concierge" },
  { href: "/dashboard/settings", label: "Account Settings" },
  { href: "/dashboard/support", label: "Support" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-champagne bg-white/70 px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="heading-display text-xl">
            Shaadi Moments
          </Link>
          <span className="text-xs text-muted">Customer dashboard (Phase 2+)</span>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr] md:px-8">
        <nav className="space-y-1 text-sm" aria-label="Dashboard">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-charcoal/80 hover:bg-champagne/40 hover:text-burgundy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <main>{children}</main>
      </div>
    </div>
  );
}