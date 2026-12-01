import { TEMPLATES } from "@/lib/data/templates";
import { getSiteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticPaths = [
    "",
    "/explore",
    "/how-it-works",
    "/pricing",
    "/about",
    "/custom-design",
    "/contact",
    "/faq",
    "/login",
    "/register",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...TEMPLATES.map((t) => ({
      url: `${base}/templates/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}