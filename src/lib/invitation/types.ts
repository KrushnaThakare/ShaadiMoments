export interface InvitationDesignTokens {
  backgroundColor: string;
  headingColor: string;
  bodyColor: string;
  accentColor: string;
  buttonColor: string;
  borderColor?: string;
  headingFont: string;
  bodyFont: string;
  decorativeFont?: string;
}

export interface InvitationCouple {
  brideName: string;
  groomName: string;
  brideNickname?: string;
  groomNickname?: string;
  coupleDisplayName?: string;
  welcomeMessage: string;
  weddingDateDisplay: string;
  venueDisplay: string;
  loveStory?: string;
  howWeMet?: string;
  hashtag?: string;
  personalMessage?: string;
}

export interface InvitationFamily {
  brideFather?: string;
  brideMother?: string;
  groomFather?: string;
  groomMother?: string;
  familyIntroduction?: string;
  hostNames?: string;
  showFamily?: boolean;
}

export interface InvitationWedding {
  /** ISO datetime for countdown (e.g. 2026-02-14T18:00:00.000Z) */
  weddingDateIso?: string;
  weddingTime?: string;
  timezone?: string;
  location?: string;
  venueName?: string;
  dressCode?: string;
  specialInstructions?: string;
}

export interface InvitationOpening {
  enabled: boolean;
  style: "envelope" | "cinematic" | "direct" | "mandala" | "curtain";
  /** Motion when guest enters the main invitation */
  entranceEffect?: "fade" | "slide-up" | "zoom-in" | "none";
  durationMs?: number;
  openingText?: string;
  allowSkip?: boolean;
}

export interface InvitationMusic {
  enabled?: boolean;
  url?: string;
  title?: string;
  /** Start on first journey tap (story / opening); loops for whole visit. */
  autoplayOnJourney?: boolean;
  loop?: boolean;
}

export type InvitationLayoutMode = "template" | "canvas";

export type InvitationPlaybackMode = "web" | "motion";

export interface InvitationSettings {
  templateSlug?: string;
  /** When `canvas`, invitation uses movable blocks in `sections` JSON. */
  layoutMode?: InvitationLayoutMode;
  /** When `motion`, overlay timeline layers play on the invite preview. */
  playbackMode?: InvitationPlaybackMode;
  /** `story` = page-by-page journey; `scroll` = single-page invite (default). */
  journeyMode?: "scroll" | "story";
  showCountdown?: boolean;
  rsvpEnabled?: boolean;
  requireEmail?: boolean;
  collectPhone?: boolean;
  collectMealPreference?: boolean;
  collectDietaryNotes?: boolean;
  maxAttendeeCount?: number;
  /** ISO date string — responses closed after end of this day (UTC). */
  rsvpDeadline?: string;
  rsvpIntro?: string;
  rsvpConfirmationMessage?: string;
  visibility?: string;
  music?: InvitationMusic;
  shareWhatsappMessage?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption?: string | null;
}

export interface InvitationDocument {
  templateSlug: string;
  couple: InvitationCouple;
  family: InvitationFamily;
  wedding: InvitationWedding;
  design: InvitationDesignTokens;
  opening: InvitationOpening;
  settings: InvitationSettings;
}

export interface EditorEventItem {
  id: string;
  name: string;
  category: string | null;
  eventDate: string | null;
  startTime: string | null;
  venueName: string | null;
  address: string | null;
  mapsUrl: string | null;
  visible: boolean;
  sortOrder: number;
}

export interface InvitationEditorState {
  title: string;
  document: InvitationDocument;
  events: EditorEventItem[];
}