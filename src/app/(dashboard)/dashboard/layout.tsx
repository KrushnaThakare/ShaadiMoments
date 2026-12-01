import { auth } from "@/auth";
import { SignOutButton } from "@/components/auth/sign-out-button";
import Link from "next/link";
import { redirect } from "next/navigation";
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

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-champagne bg-white/70 px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href="/" className="heading-display text-xl">
            Shaadi Moments
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted sm:inline">{session.user.email}</span>
            <SignOutButton />
          </div>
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