import { ButtonLink } from "@/components/ui/button";
import { getTemplateBySlug, TEMPLATES } from "@/lib/data/templates";
import { formatInrFromPaise } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return { title: "Template not found" };
  return {
    title: template.name,
    description: template.shortDescription,
  };
}

export default async function TemplateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <Link href="/explore" className="text-sm text-burgundy hover:underline">
        ← Back to gallery
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <div
            className="premium-card aspect-[3/4] overflow-hidden"
            style={{
              background: `linear-gradient(165deg, ${template.palette[2]} 0%, ${template.palette[0]} 45%, ${template.palette[1]} 100%)`,
            }}
            aria-label={`${template.name} desktop preview`}
          />
          <div className="mx-auto w-40">
            <div
              className="premium-card aspect-[9/16] overflow-hidden"
              style={{
                background: `linear-gradient(165deg, ${template.palette[2]} 0%, ${template.palette[0]} 60%, ${template.palette[1]} 100%)`,
              }}
              aria-label="Mobile preview"
            />
            <p className="mt-2 text-center text-xs text-muted">Mobile preview</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
            {template.categoryLabel}
          </p>
          <h1 className="heading-display mt-2 text-4xl">{template.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
            {template.shortDescription}
          </p>
          <p className="mt-6 text-2xl font-semibold text-burgundy">
            {template.priceInPaise === 0
              ? "Included with Essential"
              : formatInrFromPaise(template.priceInPaise)}
          </p>

          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-burgundy">Customization</dt>
              <dd className="mt-1 text-charcoal/80">
                Colors, fonts, backgrounds, sections, events, gallery, opening animation, RSVP.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-burgundy">Supported languages</dt>
              <dd className="mt-1 text-charcoal/80">{template.languages.join(", ")}</dd>
            </div>
            <div>
              <dt className="font-semibold text-burgundy">Included features</dt>
              <dd className="mt-1 text-charcoal/80">
                Live editor preview, publishable URL, guest RSVP, WhatsApp share, countdown, events
                timeline.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-burgundy">Animation styles</dt>
              <dd className="mt-1 text-charcoal/80">{template.animationStyles.join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`/register?template=${template.slug}`} size="lg">
              Customize this design
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline" size="lg">
              View pricing
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}