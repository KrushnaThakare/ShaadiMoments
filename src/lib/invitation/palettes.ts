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
];