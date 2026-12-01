const PRODUCTION_FALLBACK = "https://shaadimoments.com";
const LOCAL_FALLBACK = "http://localhost:3000";

/**
 * Canonical app URL for metadata, sitemap, and robots.
 * Empty or invalid NEXT_PUBLIC_APP_URL in .env.local must not crash the app.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      return `${parsed.protocol}//${parsed.host}`;
    } catch {
      // fall through
    }
  }

  return process.env.NODE_ENV === "production" ? PRODUCTION_FALLBACK : LOCAL_FALLBACK;
}