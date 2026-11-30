import type { ReactNode } from "react";

interface ContentPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function ContentPage({ title, subtitle, children }: ContentPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="heading-display text-4xl">{title}</h1>
      {subtitle ? <p className="mt-4 text-lg text-charcoal/80">{subtitle}</p> : null}
      <div className="mt-10 max-w-none space-y-4 text-charcoal/85 [&_h2]:heading-display [&_h2]:mt-10 [&_h2]:text-2xl [&_li]:text-base [&_p]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}