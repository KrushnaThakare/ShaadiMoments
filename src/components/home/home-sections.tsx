import { ButtonLink } from "@/components/ui/button";
import { HOME_FAQS } from "@/lib/data/faqs";
import { PRICING_PLANS } from "@/lib/data/pricing";
import { TEMPLATES, TEMPLATE_CATEGORIES } from "@/lib/data/templates";
import { formatInrFromPaise } from "@/lib/utils";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

function InvitationPreviewMock() {
  return (
    <div className="premium-card relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden p-6 md:max-w-md">
      <div className="absolute inset-0 bg-gradient-to-b from-champagne/40 to-ivory" />
      <div className="relative flex h-full flex-col items-center justify-between border border-gold/30 bg-white/60 p-6 text-center">
        <p className="heading-decorative text-2xl">Together with their families</p>
        <div>
          <p className="heading-display text-3xl">Aarav</p>
          <p className="heading-decorative my-2 text-xl">&</p>
          <p className="heading-display text-3xl">Isha</p>
        </div>
        <p className="text-sm tracking-[0.25em] text-muted uppercase">
          14 · February · 2027
        </p>
        <p className="text-xs text-charcoal/70">Udaipur · Rajasthan</p>
        <div className="mt-4 flex gap-1.5" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
          <span className="h-1 w-1 rounded-full bg-burgundy/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-burgundy/5 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="heading-decorative text-lg md:text-xl">Shaadi Moments</p>
          <h1 className="heading-display mt-3 text-4xl text-balance md:text-5xl lg:text-6xl">
            Your Wedding Deserves More Than an Invitation.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/85">
            Create a beautiful digital wedding experience that tells your story, celebrates your
            traditions, and brings your loved ones together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/register" size="lg">
              Create Your Invitation
            </ButtonLink>
            <ButtonLink href="/explore" variant="outline" size="lg">
              Explore Designs
            </ButtonLink>
          </div>
        </div>
        <InvitationPreviewMock />
      </div>
    </section>
  );
}

export function FeaturedTemplatesSection() {
  const featured = TEMPLATES.slice(0, 4);
  return (
    <section className="section-padding bg-white/50">
      
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="heading-decorative text-xl">Curated for you</p>
              <h2 className="heading-display mt-2 text-3xl md:text-4xl">Featured invitation designs</h2>
            </div>
            <Link href="/explore" className="inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:underline">
              View all designs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((t) => (
              <Link key={t.slug} href={`/templates/${t.slug}`} className="premium-card group block overflow-hidden p-0">
                <div
                  className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(145deg, ${t.palette[2]} 0%, ${t.palette[0]} 55%, ${t.palette[1]} 100%)`,
                  }}
                />
                <div className="p-5">
                  <p className="text-xs font-medium tracking-wide text-muted uppercase">{t.categoryLabel}</p>
                  <h3 className="heading-display mt-1 text-xl">{t.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-charcoal/75">{t.shortDescription}</p>
                  <p className="mt-3 text-sm font-medium text-burgundy">
                    {t.priceInPaise === 0 ? "Included in Essential" : formatInrFromPaise(t.priceInPaise)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      
    </section>
  );
}

export function CategoriesSection() {
  const cats = TEMPLATE_CATEGORIES.filter((c) => c.slug !== "all");
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl text-center">
        <p className="heading-decorative text-xl">Every aesthetic</p>
        <h2 className="heading-display mt-2 text-3xl md:text-4xl">Explore wedding invitation categories</h2>
        
          
          
        
        
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {cats.map((cat) => (
            <Link
              key={cat.slug}
              href={`/explore?category=${cat.slug}`}
              className="rounded-full border border-champagne bg-white/80 px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-gold/50 hover:text-burgundy"
            >
              {cat.label}
            </Link>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    { title: "Choose a design", body: "Browse royal, minimal, floral, and luxury templates with live previews." },
    { title: "Personalize every detail", body: "Couple story, family, events, colors, fonts, galleries, and animations." },
    { title: "Publish & celebrate", body: "Share your unique link, collect RSVPs, and update anytime." },
  ];
  return (
    <section className="section-padding bg-champagne/25">
      
      <h2 className="heading-display text-center text-3xl md:text-4xl">How Shaadi Moments works</h2>
      
      
      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="premium-card p-8 text-center">
            <span className="heading-decorative text-3xl">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="heading-display mt-4 text-xl">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <ButtonLink href="/how-it-works" variant="outline">
          See the full journey
        </ButtonLink>
      </div>
      
    </section>
  );
}

export function CustomizationShowcase() {
  return (
    <section className="section-padding">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="premium-card p-8 md:p-10">
          <h2 className="heading-display text-3xl">Invitation customization studio</h2>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            Ten curated color palettes, font pairings, paper textures, mandala motifs, and
            section layouts — applied instantly across your entire invitation with live preview.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-charcoal/80">
            <li>• Ivory & Gold, Burgundy & Champagne, Emerald & Gold, and more</li>
            <li>• Reorder sections: story, events, venue, RSVP, gallery</li>
            <li>• Envelope, cinematic intro, or direct opening</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["Ivory & Gold", "Burgundy & Champagne", "Emerald & Gold", "Sunset Palette"].map(
            (label, idx) => (
              <div
                key={label}
                className="premium-card flex aspect-square items-end p-4 text-sm font-medium text-white"
                style={{
                  background: [
                    "linear-gradient(135deg,#B28B58,#F8F5EF)",
                    "linear-gradient(135deg,#6B2637,#E8DCC8)",
                    "linear-gradient(135deg,#173D35,#B28B58)",
                    "linear-gradient(135deg,#E8A87C,#6B2637)",
                  ][idx],
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function AiShowcaseSection() {
  return (
    <section className="section-padding bg-emerald text-ivory">
      
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-1 text-sm">
            <Sparkles className="h-4 w-4 text-gold" aria-hidden />
            AI Concierge
          </div>
          <h2 className="heading-display mt-4 text-3xl text-ivory md:text-4xl">
            SHAADI MOMENTS AI CONCIERGE
          </h2>
          <p className="mt-4 max-w-xl text-ivory/90">
            Generate invitation wording, refine tone, suggest palettes, and plan event descriptions —
            always with preview and your approval before anything is applied.
          </p>
          <ButtonLink href="/register" variant="secondary" className="mt-8">
            Try AI in the editor
          </ButtonLink>
        </div>
        
        <div className="premium-card flex-1 border-ivory/10 bg-white/10 p-6 text-charcoal backdrop-blur-md">
          <p className="text-xs font-semibold tracking-wide text-burgundy uppercase">Suggested prompt</p>
          <p className="mt-3 text-sm leading-relaxed">
            &ldquo;Royal Rajasthani wedding with deep burgundy, antique gold, palace arches, and
            elegant serif fonts.&rdquo;
          </p>
          <p className="mt-4 text-xs text-muted">
            AI recommends templates, colors, and typography — configure API keys in production.
          </p>
        </div>
        
      </div>
      
    </section>
  );
}

export function CultureShowcases() {
  return (
    <section className="section-padding bg-white/40">
      <div className="mx-auto max-w-7xl">
        <h2 className="heading-display text-center text-3xl md:text-4xl">Celebrations worldwide</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="premium-card overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-burgundy via-gold/40 to-ivory" />
            <div className="p-8">
              <h3 className="heading-display text-2xl">Indian wedding celebrations</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                Multi-day functions, family introductions, traditional motifs, and bilingual copy for
                Haldi, Mehendi, Sangeet, Anand Karaj, Nikah, and more.
              </p>
            </div>
          </div>
          <div className="premium-card overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-emerald via-champagne to-ivory" />
            <div className="p-8">
              <h3 className="heading-display text-2xl">International & destination weddings</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                Minimal editorial layouts, travel and accommodation sections, and elegant experiences
                for guests joining from across the globe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PremiumFeaturesSection() {
  const features = [
    "Unique invitation URLs with privacy controls",
    "RSVP management and CSV export",
    "WhatsApp, email, and QR sharing",
    "Licensed-friendly music and video embeds",
    "Password-protected and unlisted modes",
    "Autosave editor with template engine",
  ];
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="heading-display text-3xl md:text-4xl">Premium platform features</h2>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 text-left sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="premium-card px-5 py-4 text-sm text-charcoal/85">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const quotes = [
    {
      quote:
        "Our families in Mumbai and Toronto experienced the same beautiful story — RSVPs came in within hours.",
      names: "Priya & Daniel",
    },
    {
      quote:
        "The editor felt like working with a luxury studio. The envelope opening made everyone emotional.",
      names: "Rahul & Meera",
    },
  ];
  return (
    <section className="section-padding bg-champagne/20">
      <h2 className="heading-display text-center text-3xl">Loved by couples</h2>
      
      
      
      
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2">
        {quotes.map((t) => (
          <blockquote key={t.names} className="premium-card p-8">
            <p className="heading-decorative text-lg leading-relaxed text-charcoal/90">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm font-medium text-burgundy">{t.names}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <h2 className="heading-display text-center text-3xl md:text-4xl">Pricing plans</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          Admin-configurable plans. Custom design available on quote.
        </p>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.slug}
              className={`premium-card flex flex-col p-8 ${plan.highlight ? "ring-2 ring-gold/50" : ""}`}
            >
              {plan.highlight ? (
                <span className="mb-4 w-fit rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-burgundy uppercase">
                  Most popular
                </span>
              ) : null}
              <h3 className="heading-display text-2xl">{plan.name}</h3>
              <p className="mt-2 text-3xl font-semibold text-burgundy">
                {formatInrFromPaise(plan.priceInPaise)}
                <span className="text-base font-normal text-muted"> +</span>
              </p>
              <p className="mt-2 text-sm text-charcoal/75">{plan.description}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-charcoal/85">
                {plan.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <ButtonLink href="/register" variant={plan.highlight ? "primary" : "outline"} className="mt-8 w-full text-center">
                Get started
              </ButtonLink>
            </div>
            
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          <Link href="/pricing" className="text-burgundy underline-offset-2 hover:underline">
            Compare all features
          </Link>
          {" · "}
          <Link href="/custom-design" className="text-burgundy underline-offset-2 hover:underline">
            Custom design service
          </Link>
        </p>
      </div>
    </section>
  );
}

export function CustomDesignCta() {
  return (
    <section className="section-padding bg-burgundy text-ivory">
      <div className="mx-auto max-w-3xl text-center">
        <p className="heading-decorative text-xl text-gold">Assisted design</p>
        <h2 className="heading-display mt-2 text-3xl text-ivory">Our team crafts your invitation</h2>
        <p className="mt-4 text-ivory/90">
          Share your vision, references, and timeline. We design, you approve, and guests receive an
          unforgettable experience.
        </p>
        <ButtonLink href="/custom-design" variant="secondary" className="mt-8">
          Request custom design
        </ButtonLink>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section-padding bg-white/50">
      <h2 className="heading-display text-center text-3xl">Frequently asked questions</h2>
      <div className="mx-auto mt-10 max-w-3xl divide-y divide-champagne">
        {HOME_FAQS.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="cursor-pointer list-none text-lg font-medium text-burgundy marker:hidden">
              {faq.question}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/85">{faq.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link href="/faq" className="text-sm font-medium text-burgundy hover:underline">
          View all FAQs
        </Link>
      </p>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="section-padding">
      <div className="premium-card mx-auto max-w-4xl bg-gradient-to-br from-champagne/50 to-ivory p-10 text-center md:p-14">
        <h2 className="heading-display text-3xl md:text-4xl">Begin your Shaadi Moments story</h2>
        <p className="mx-auto mt-4 max-w-xl text-charcoal/85">
          Luxury digital invitations, thoughtful RSVPs, and a platform built for how you celebrate.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/register" size="lg">
            Create Your Invitation
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Talk to us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}