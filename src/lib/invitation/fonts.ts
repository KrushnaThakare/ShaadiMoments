/** Google Fonts families — include Devanagari for Hindi & Marathi. */

export interface InvitationFontOption {
  id: string;
  label: string;
  family: string;
  /** CSS generic fallback */
  category: "serif" | "sans" | "display" | "script";
  scripts: ("latin" | "devanagari")[];
}

export const INVITATION_FONTS: InvitationFontOption[] = [
  { id: "playfair", label: "Playfair Display (English)", family: "Playfair Display", category: "serif", scripts: ["latin"] },
  { id: "cormorant", label: "Cormorant Garamond (English)", family: "Cormorant Garamond", category: "serif", scripts: ["latin"] },
  { id: "dm-sans", label: "DM Sans (English)", family: "DM Sans", category: "sans", scripts: ["latin"] },
  { id: "lora", label: "Lora (English)", family: "Lora", category: "serif", scripts: ["latin"] },
  { id: "great-vibes", label: "Great Vibes (Script)", family: "Great Vibes", category: "script", scripts: ["latin"] },
  { id: "montserrat", label: "Montserrat (English)", family: "Montserrat", category: "sans", scripts: ["latin"] },
  { id: "poppins", label: "Poppins (English + Hindi)", family: "Poppins", category: "sans", scripts: ["latin", "devanagari"] },
  { id: "noto-sans-deva", label: "Noto Sans (Hindi / Marathi)", family: "Noto Sans Devanagari", category: "sans", scripts: ["devanagari"] },
  { id: "noto-serif-deva", label: "Noto Serif (Hindi / Marathi)", family: "Noto Serif Devanagari", category: "serif", scripts: ["devanagari"] },
  { id: "tiro-hindi", label: "Tiro Devanagari Hindi", family: "Tiro Devanagari Hindi", category: "serif", scripts: ["devanagari"] },
  { id: "tiro-marathi", label: "Tiro Devanagari Marathi", family: "Tiro Devanagari Marathi", category: "serif", scripts: ["devanagari"] },
  { id: "hind", label: "Hind (Hindi / Marathi)", family: "Hind", category: "sans", scripts: ["latin", "devanagari"] },
  { id: "mukta", label: "Mukta (Hindi / Marathi)", family: "Mukta", category: "sans", scripts: ["latin", "devanagari"] },
  { id: "yatra", label: "Yatra One (Decorative Hindi)", family: "Yatra One", category: "display", scripts: ["devanagari"] },
];

export function fontFamilyCss(family: string, category: InvitationFontOption["category"] = "serif"): string {
  const generic = category === "sans" ? "sans-serif" : category === "script" ? "cursive" : "serif";
  return `"${family}", ${generic}`;
}

export function googleFontsStylesheetHref(families: string[]): string {
  const unique = [...new Set(families.filter(Boolean))];
  if (unique.length === 0) return "";
  const query = unique
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}

export function findFontByFamily(family: string): InvitationFontOption | undefined {
  return INVITATION_FONTS.find((f) => f.family === family);
}