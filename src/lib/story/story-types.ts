/** Multi-scene invitation journey (stored in `Invitation.sections`). */

import type { MotionLayer } from "@/lib/motion/motion-types";

export const STORY_SECTION_TYPE = "invitationStory" as const;
export const STORY_SECTION_VERSION = 1 as const;

export type StorySceneKind =
  | "gate"
  | "announcement"
  | "couple-photo"
  | "venue"
  | "events"
  | "full-invite"
  | "rsvp"
  | "custom";

export interface StorySceneMotion {
  durationMs: number;
  layers: MotionLayer[];
}

export interface StoryScene {
  id: string;
  kind: StorySceneKind;
  title: string;
  subtitle?: string;
  body?: string;
  /** Hero image (e.g. couple portrait from Media or custom URL). */
  imageUrl?: string;
  buttonLabel?: string;
  /** Motion asset id played between previous scene and this one. */
  transitionInAssetId?: string;
  motion?: StorySceneMotion;
}

export interface InvitationStory {
  type: typeof STORY_SECTION_TYPE;
  version: typeof STORY_SECTION_VERSION;
  enabled: boolean;
  scenes: StoryScene[];
}

export function defaultInvitationStory(seed?: {
  openingText?: string;
  coupleName?: string;
  date?: string;
  venue?: string;
}): InvitationStory {
  return {
    type: STORY_SECTION_TYPE,
    version: STORY_SECTION_VERSION,
    enabled: false,
    scenes: [
      {
        id: "scene-gate",
        kind: "gate",
        title: seed?.openingText ?? "You are invited",
        subtitle: seed?.coupleName,
        buttonLabel: "Enter invitation",
        transitionInAssetId: "transition-light-sweep",
      },
      {
        id: "scene-card",
        kind: "announcement",
        title: seed?.coupleName ?? "Our wedding",
        subtitle: seed?.date,
        body: "Together with their families, they invite you to celebrate.",
        buttonLabel: "Continue",
        transitionInAssetId: "transition-light-sweep",
      },
      {
        id: "scene-venue",
        kind: "venue",
        title: "Save the date",
        subtitle: seed?.date,
        body: seed?.venue,
        buttonLabel: "View full invitation",
        transitionInAssetId: "transition-light-sweep",
      },
      {
        id: "scene-main",
        kind: "full-invite",
        title: "Invitation",
        buttonLabel: "",
      },
    ],
  };
}