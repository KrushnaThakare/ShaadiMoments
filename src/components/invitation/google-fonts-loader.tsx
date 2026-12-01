"use client";

import { googleFontsStylesheetHref } from "@/lib/invitation/fonts";

export function GoogleFontsLoader({
  families,
}: {
  families: string[];
}) {
  const href = googleFontsStylesheetHref(families);
  if (!href) return null;
  return <link rel="stylesheet" href={href} />;
}