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
  design: {
    backgroundColor: "#F8F5EF",
    headingColor: "#6B2637",
    bodyColor: "#29231F",
    accentColor: "#B28B58",
    buttonColor: "#6B2637",
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
  },
};