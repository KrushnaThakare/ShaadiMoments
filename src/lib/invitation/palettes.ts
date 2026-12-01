import type { InvitationDesignTokens } from "./types";

export interface DesignPalette {
  id: string;
  label: string;
  tokens: Pick<
    InvitationDesignTokens,
    "backgroundColor" | "headingColor" | "bodyColor" | "accentColor" | "buttonColor" | "borderColor"
  >;
}

export const DESIGN_PALETTES: DesignPalette[] = [
  {
    id: "ivory-gold",
    label: "Ivory & Gold",
    tokens: {
      backgroundColor: "#F8F5EF",
      headingColor: "#6B2637",
      bodyColor: "#29231F",
      accentColor: "#B28B58",
      buttonColor: "#6B2637",
      borderColor: "#E8DCC8",
    },
  },
  {
    id: "burgundy-champagne",
    label: "Burgundy & Champagne",
    tokens: {
      backgroundColor: "#E8DCC8",
      headingColor: "#6B2637",
      bodyColor: "#29231F",
      accentColor: "#6B2637",
      buttonColor: "#6B2637",
      borderColor: "#B28B58",
    },
  },
  {
    id: "emerald-gold",
    label: "Emerald & Gold",
    tokens: {
      backgroundColor: "#F8F5EF",
      headingColor: "#173D35",
      bodyColor: "#29231F",
      accentColor: "#B28B58",
      buttonColor: "#173D35",
      borderColor: "#173D35",
    },
  },
  {
    id: "blush-rose",
    label: "Blush & Rose",
    tokens: {
      backgroundColor: "#F3E5F0",
      headingColor: "#6B2637",
      bodyColor: "#29231F",
      accentColor: "#C77B8E",
      buttonColor: "#6B2637",
      borderColor: "#E8C4C4",
    },
  },
  {
    id: "black-gold",
    label: "Black & Gold",
    tokens: {
      backgroundColor: "#1A1A1A",
      headingColor: "#F8F5EF",
      bodyColor: "#E8DCC8",
      accentColor: "#B28B58",
      buttonColor: "#B28B58",
      borderColor: "#B28B58",
    },
  },
  {
    id: "marigold-saffron",
    label: "Marigold & Saffron",
    tokens: {
      backgroundColor: "#FFF8E7",
      headingColor: "#B45309",
      bodyColor: "#44372A",
      accentColor: "#EA580C",
      buttonColor: "#C2410C",
      borderColor: "#FDBA74",
    },
  },
  {
    id: "royal-blue-silver",
    label: "Royal Blue & Silver",
    tokens: {
      backgroundColor: "#E8EEF7",
      headingColor: "#1E3A5F",
      bodyColor: "#1C2833",
      accentColor: "#64748B",
      buttonColor: "#1E3A5F",
      borderColor: "#94A3B8",
    },
  },
  {
    id: "lotus-pink",
    label: "Lotus Pink",
    tokens: {
      backgroundColor: "#FDF2F8",
      headingColor: "#9D174D",
      bodyColor: "#4A3044",
      accentColor: "#DB2777",
      buttonColor: "#9D174D",
      borderColor: "#F9A8D4",
    },
  },
  {
    id: "forest-cream",
    label: "Forest & Cream",
    tokens: {
      backgroundColor: "#F5F5F0",
      headingColor: "#14532D",
      bodyColor: "#1F2937",
      accentColor: "#15803D",
      buttonColor: "#14532D",
      borderColor: "#86EFAC",
    },
  },
  {
    id: "midnight-rose",
    label: "Midnight Rose",
    tokens: {
      backgroundColor: "#1F1520",
      headingColor: "#FBCFE8",
      bodyColor: "#E5D4E0",
      accentColor: "#F472B6",
      buttonColor: "#DB2777",
      borderColor: "#831843",
    },
  },
  {
    id: "terracotta-sand",
    label: "Terracotta & Sand",
    tokens: {
      backgroundColor: "#F5EDE4",
      headingColor: "#9A3412",
      bodyColor: "#44403C",
      accentColor: "#C2410C",
      buttonColor: "#9A3412",
      borderColor: "#D6D3D1",
    },
  },
  {
    id: "peacock-teal",
    label: "Peacock Teal",
    tokens: {
      backgroundColor: "#ECFEFF",
      headingColor: "#0F766E",
      bodyColor: "#134E4A",
      accentColor: "#D97706",
      buttonColor: "#0F766E",
      borderColor: "#5EEAD4",
    },
  },
  {
    id: "classic-white-gold",
    label: "Classic White & Gold",
    tokens: {
      backgroundColor: "#FFFFFF",
      headingColor: "#29231F",
      bodyColor: "#44403C",
      accentColor: "#B28B58",
      buttonColor: "#6B2637",
      borderColor: "#E8DCC8",
    },
  },
];