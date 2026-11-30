export interface InvitationDesignTokens {
  backgroundColor: string;
  headingColor: string;
  bodyColor: string;
  accentColor: string;
  buttonColor: string;
  headingFont: string;
  bodyFont: string;
}

export interface InvitationCouple {
  brideName: string;
  groomName: string;
  weddingDateDisplay: string;
  venueDisplay: string;
  welcomeMessage: string;
}

export interface InvitationDocument {
  templateSlug: string;
  couple: InvitationCouple;
  design: InvitationDesignTokens;
}