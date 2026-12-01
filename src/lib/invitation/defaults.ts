import type { InvitationDocument } from "./types";

export const defaultInvitationDocument: InvitationDocument = {
  templateSlug: "maharani-gold",
  couple: {
    brideName: "Isha",
    groomName: "Aarav",
    weddingDateDisplay: "14 February 2027",
    venueDisplay: "Udaipur, Rajasthan",
    welcomeMessage:
      "Together with their families, they invite you to celebrate their wedding.",
  },
  family: { showFamily: true },
  wedding: {},
  design: {
    backgroundColor: "#F8F5EF",
    headingColor: "#6B2637",
    bodyColor: "#29231F",
    accentColor: "#B28B58",
    buttonColor: "#6B2637",
    borderColor: "#E8DCC8",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
    decorativeFont: "Cormorant Garamond",
  },
  opening: {
    enabled: true,
    style: "envelope",
    entranceEffect: "fade",
    durationMs: 2800,
    openingText: "You are invited",
    allowSkip: true,
  },
  settings: {
    rsvpEnabled: true,
    showCountdown: true,
    layoutMode: "template",
    templateSlug: "maharani-gold",
  },
};