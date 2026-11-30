export type TemplateCategorySlug =
  | "royal-indian"
  | "traditional"
  | "floral"
  | "minimal"
  | "modern"
  | "luxury"
  | "destination"
  | "pastel"
  | "romantic"
  | "dark-dramatic"
  | "heritage"
  | "contemporary"
  | "animated"
  | "photo-based"
  | "video";

export type WeddingCulture = "indian" | "international" | "fusion" | "sikh" | "muslim" | "christian";

export interface InvitationTemplateSeed {
  slug: string;
  name: string;
  category: TemplateCategorySlug;
  categoryLabel: string;
  shortDescription: string;
  priceInPaise: number;
  isPremium: boolean;
  cultures: WeddingCulture[];
  languages: string[];
  animationStyles: string[];
  colorTags: string[];
  isPhotoBased: boolean;
  palette: string[];
}

export const TEMPLATE_CATEGORIES: { slug: TemplateCategorySlug | "all"; label: string }[] = [
  { slug: "all", label: "All Designs" },
  { slug: "royal-indian", label: "Royal Indian" },
  { slug: "traditional", label: "Traditional" },
  { slug: "floral", label: "Floral" },
  { slug: "minimal", label: "Minimal" },
  { slug: "modern", label: "Modern" },
  { slug: "luxury", label: "Luxury" },
  { slug: "destination", label: "Destination Wedding" },
  { slug: "pastel", label: "Pastel" },
  { slug: "romantic", label: "Romantic" },
  { slug: "dark-dramatic", label: "Dark & Dramatic" },
  { slug: "heritage", label: "Heritage" },
  { slug: "contemporary", label: "Contemporary" },
  { slug: "animated", label: "Animated" },
  { slug: "photo-based", label: "Photo-Based" },
  { slug: "video", label: "Video Invitations" },
];

export const TEMPLATES: InvitationTemplateSeed[] = [
  {
    slug: "maharani-gold",
    name: "Maharani Gold",
    category: "royal-indian",
    categoryLabel: "Royal Indian",
    shortDescription: "Palatial burgundy and antique gold with mandala motifs and regal serif typography.",
    priceInPaise: 0,
    isPremium: false,
    cultures: ["indian"],
    languages: ["en", "hi"],
    animationStyles: ["envelope"],
    colorTags: ["burgundy", "gold", "ivory"],
    isPhotoBased: true,
    palette: ["#6B2637", "#B28B58", "#F8F5EF"],
  },
  {
    slug: "jaipur-heritage",
    name: "Jaipur Heritage",
    category: "heritage",
    categoryLabel: "Heritage",
    shortDescription: "Rajasthan-inspired arches, terracotta accents, and timeless family introductions.",
    priceInPaise: 99900,
    isPremium: true,
    cultures: ["indian", "fusion"],
    languages: ["en", "hi", "gu"],
    animationStyles: ["cinematic"],
    colorTags: ["terracotta", "cream", "gold"],
    isPhotoBased: true,
    palette: ["#9C4A35", "#E8DCC8", "#B28B58"],
  },
  {
    slug: "garden-romance",
    name: "Garden Romance",
    category: "floral",
    categoryLabel: "Floral",
    shortDescription: "Soft florals, blush tones, and airy layouts for intimate celebrations.",
    priceInPaise: 0,
    isPremium: false,
    cultures: ["international", "fusion"],
    languages: ["en", "fr"],
    animationStyles: ["direct"],
    colorTags: ["blush", "sage", "ivory"],
    isPhotoBased: true,
    palette: ["#E8C4C4", "#A8B5A0", "#F8F5EF"],
  },
  {
    slug: "modern-minimal",
    name: "Modern Minimal",
    category: "minimal",
    categoryLabel: "Minimal",
    shortDescription: "Editorial typography, generous whitespace, and refined monochrome accents.",
    priceInPaise: 59900,
    isPremium: false,
    cultures: ["international"],
    languages: ["en"],
    animationStyles: ["direct"],
    colorTags: ["black", "white", "charcoal"],
    isPhotoBased: false,
    palette: ["#29231F", "#FFFFFF", "#8A8177"],
  },
  {
    slug: "azure-destination",
    name: "Azure Destination",
    category: "destination",
    categoryLabel: "Destination Wedding",
    shortDescription: "Coastal blues and sunset gold for celebrations away from home.",
    priceInPaise: 199900,
    isPremium: true,
    cultures: ["international", "fusion"],
    languages: ["en", "es"],
    animationStyles: ["cinematic"],
    colorTags: ["blue", "gold", "sand"],
    isPhotoBased: true,
    palette: ["#1A4F6E", "#B28B58", "#F8F5EF"],
  },
  {
    slug: "emerald-royalty",
    name: "Emerald Royalty",
    category: "luxury",
    categoryLabel: "Luxury",
    shortDescription: "Deep emerald, champagne silk textures, and jewel-toned event cards.",
    priceInPaise: 199900,
    isPremium: true,
    cultures: ["indian", "international"],
    languages: ["en", "hi"],
    animationStyles: ["envelope"],
    colorTags: ["emerald", "champagne", "gold"],
    isPhotoBased: true,
    palette: ["#173D35", "#E8DCC8", "#B28B58"],
  },
  {
    slug: "pastel-dream",
    name: "Pastel Dream",
    category: "pastel",
    categoryLabel: "Pastel",
    shortDescription: "Lavender, silver, and soft gradients for a whimsical welcome.",
    priceInPaise: 99900,
    isPremium: true,
    cultures: ["international"],
    languages: ["en"],
    animationStyles: ["direct"],
    colorTags: ["lavender", "silver", "blush"],
    isPhotoBased: true,
    palette: ["#C9B8E0", "#D8D8D8", "#F3E5F0"],
  },
  {
    slug: "noir-drama",
    name: "Noir Drama",
    category: "dark-dramatic",
    categoryLabel: "Dark & Dramatic",
    shortDescription: "Black-and-gold cinematic intro with bold typographic statements.",
    priceInPaise: 199900,
    isPremium: true,
    cultures: ["international", "fusion"],
    languages: ["en"],
    animationStyles: ["cinematic", "animated"],
    colorTags: ["black", "gold"],
    isPhotoBased: true,
    palette: ["#1A1A1A", "#B28B58", "#6B2637"],
  },
  {
    slug: "sangeet-night",
    name: "Sangeet Night",
    category: "animated",
    categoryLabel: "Animated",
    shortDescription: "Sparkle effects, event timeline, and vibrant sangeet styling.",
    priceInPaise: 99900,
    isPremium: true,
    cultures: ["indian"],
    languages: ["en", "hi", "pa"],
    animationStyles: ["animated", "envelope"],
    colorTags: ["magenta", "gold", "burgundy"],
    isPhotoBased: true,
    palette: ["#6B2637", "#B28B58", "#4A1942"],
  },
  {
    slug: "anand-karaj-grace",
    name: "Anand Karaj Grace",
    category: "traditional",
    categoryLabel: "Traditional",
    shortDescription: "Classic ceremonial layout with multi-event Punjabi wedding support.",
    priceInPaise: 59900,
    isPremium: false,
    cultures: ["sikh", "indian"],
    languages: ["en", "pa"],
    animationStyles: ["envelope"],
    colorTags: ["burgundy", "gold", "ivory"],
    isPhotoBased: true,
    palette: ["#6B2637", "#B28B58", "#F8F5EF"],
  },
  {
    slug: "contemporary-love",
    name: "Contemporary Love",
    category: "contemporary",
    categoryLabel: "Contemporary",
    shortDescription: "Split layouts, asymmetric galleries, and modern sans pairings.",
    priceInPaise: 99900,
    isPremium: true,
    cultures: ["international", "fusion"],
    languages: ["en", "fr", "es"],
    animationStyles: ["direct"],
    colorTags: ["charcoal", "ivory", "gold"],
    isPhotoBased: true,
    palette: ["#29231F", "#F8F5EF", "#B28B58"],
  },
  {
    slug: "cinema-save-date",
    name: "Cinema Save the Date",
    category: "video",
    categoryLabel: "Video Invitations",
    shortDescription: "Hero video section, teaser embeds, and music controls guest-triggered.",
    priceInPaise: 199900,
    isPremium: true,
    cultures: ["international", "indian"],
    languages: ["en", "hi"],
    animationStyles: ["cinematic"],
    colorTags: ["burgundy", "black", "gold"],
    isPhotoBased: true,
    palette: ["#6B2637", "#1A1A1A", "#B28B58"],
  },
];

export function getTemplateBySlug(slug: string): InvitationTemplateSeed | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}