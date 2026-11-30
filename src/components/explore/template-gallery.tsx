"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  TEMPLATES,
  TEMPLATE_CATEGORIES,
  type InvitationTemplateSeed,
  type WeddingCulture,
} from "@/lib/data/templates";
import { formatInrFromPaise } from "@/lib/utils";

type PremiumFilter = "all" | "free" | "premium";

export function TemplateGallery() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>(initialCategory);
  const [culture, setCulture] = useState<string>("all");
  const [language, setLanguage] = useState<string>("all");
  const [premium, setPremium] = useState<PremiumFilter>("all");
  const [photoBased, setPhotoBased] = useState<string>("all");

  const filtered = useMemo(() => {
    return TEMPLATES.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (culture !== "all" && !t.cultures.includes(culture as WeddingCulture)) return false;
      if (language !== "all" && !t.languages.includes(language)) return false;
      if (premium === "free" && t.isPremium) return false;
      if (premium === "premium" && !t.isPremium) return false;
      if (photoBased === "photo" && !t.isPhotoBased) return false;
      if (photoBased === "illustration" && t.isPhotoBased) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const haystack = `${t.name} ${t.shortDescription} ${t.categoryLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [category, culture, language, premium, photoBased, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <header className="max-w-2xl">
        <p className="heading-decorative text-xl">Template gallery</p>
        <h1 className="heading-display mt-2 text-4xl">Explore invitations</h1>
        <p className="mt-4 text-charcoal/80">
          Filter by culture, language, category, and style. Every design is rendered through our shared
          template engine for consistent customization.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="premium-card h-fit space-y-6 p-6">
          <div>
            <label className="text-xs font-semibold tracking-wide text-burgundy uppercase" htmlFor="search">
              Search
            </label>
            <input
              id="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Template name..."
              className="mt-2 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-gold"
            />
          </div>

          <FilterSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={TEMPLATE_CATEGORIES.map((c) => ({ value: c.slug, label: c.label }))}
          />

          <FilterSelect
            label="Wedding culture"
            value={culture}
            onChange={setCulture}
            options={[
              { value: "all", label: "All cultures" },
              { value: "indian", label: "Indian" },
              { value: "international", label: "International" },
              { value: "fusion", label: "Fusion" },
              { value: "sikh", label: "Sikh" },
              { value: "muslim", label: "Muslim" },
              { value: "christian", label: "Christian" },
            ]}
          />

          <FilterSelect
            label="Language"
            value={language}
            onChange={setLanguage}
            options={[
              { value: "all", label: "Any language" },
              { value: "en", label: "English" },
              { value: "hi", label: "Hindi" },
              { value: "mr", label: "Marathi" },
              { value: "gu", label: "Gujarati" },
              { value: "pa", label: "Punjabi" },
            ]}
          />

          <FilterSelect
            label="Premium"
            value={premium}
            onChange={(v) => setPremium(v as PremiumFilter)}
            options={[
              { value: "all", label: "All" },
              { value: "free", label: "Included in Essential" },
              { value: "premium", label: "Premium only" },
            ]}
          />

          <FilterSelect
            label="Visual style"
            value={photoBased}
            onChange={setPhotoBased}
            options={[
              { value: "all", label: "All" },
              { value: "photo", label: "Photo-based" },
              { value: "illustration", label: "Illustration-based" },
            ]}
          />
        </aside>

        <section>
          <p className="text-sm text-muted">
            {filtered.length} design{filtered.length === 1 ? "" : "s"}
          </p>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((t) => (
              <TemplateCard key={t.slug} template={t} />
            ))}
          </ul>
          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-muted">No templates match your filters.</p>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <label className="text-xs font-semibold tracking-wide text-burgundy uppercase" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-gold"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TemplateCard({ template: t }: { template: InvitationTemplateSeed }) {
  return (
    <li className="premium-card flex flex-col overflow-hidden p-0">
      <section>
      <div
        className="aspect-[4/5] w-full"
        style={{
          background: `linear-gradient(160deg, ${t.palette[2]} 10%, ${t.palette[0]} 50%, ${t.palette[1]} 100%)`,
        }}
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">{t.categoryLabel}</p>
        <h2 className="heading-display mt-1 text-xl">{t.name}</h2>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-charcoal/75">{t.shortDescription}</p>
        <p className="mt-3 text-sm font-medium text-burgundy">
          {t.priceInPaise === 0 ? "Essential" : formatInrFromPaise(t.priceInPaise)}
          {t.isPremium ? " · Premium" : ""}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/templates/${t.slug}`}
            className="rounded-full border border-champagne px-4 py-2 text-xs font-medium hover:border-gold"
          >
            Preview
          </Link>
          <Link
            href={`/register?template=${t.slug}`}
            className="rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-white hover:bg-burgundy/90"
          >
            Customize
          </Link>
        </div>
      </div>
      </section>
    </li>
  );
}