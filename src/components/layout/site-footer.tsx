import Link from "next/link";

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/explore", label: "Explore Invitations" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/custom-design", label: "Custom Design" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/refund", label: "Refund Policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-champagne bg-champagne/30">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="heading-display text-2xl">Shaadi Moments</p>
            <p className="mt-2 text-sm text-muted">
              Your Wedding. Your Story. Your Moments.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/80">
              Premium digital wedding invitations for Indian and international couples — designed
              with elegance, emotion, and unforgettable guest experiences.
            </p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold tracking-wide text-burgundy uppercase">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-charcoal/80 transition-colors hover:text-burgundy"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-champagne/80 pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Shaadi Moments. All rights reserved.</p>
          <p>Crafted for celebrations across India and the world.</p>
        </div>
      </div>
    </footer>
  );
}