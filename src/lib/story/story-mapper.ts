import { normalizeMotionLayer } from "@/lib/motion/motion-mapper";
import type { MotionLayer } from "@/lib/motion/motion-types";
import { STORY_SECTION_TYPE, STORY_SECTION_VERSION, defaultInvitationStory, type InvitationStory, type StoryScene } from "@/lib/story/story-types";

function normalizeScene(raw: unknown): StoryScene | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === "string" ? o.id : null;
  const kind = o.kind as StoryScene["kind"];
  const title = typeof o.title === "string" ? o.title : "";
  if (!id || !kind) return null;
  const validKinds: StoryScene["kind"][] = [
    "gate",
    "announcement",
    "couple-photo",
    "venue",
    "events",
    "full-invite",
    "rsvp",
    "custom",
  ];
  if (!validKinds.includes(kind)) return null;

  return {
    id,
    kind,
    title,
    subtitle: typeof o.subtitle === "string" ? o.subtitle : undefined,
    body: typeof o.body === "string" ? o.body : undefined,
    imageUrl: typeof o.imageUrl === "string" ? o.imageUrl : undefined,
    buttonLabel: typeof o.buttonLabel === "string" ? o.buttonLabel : undefined,
    transitionInAssetId: typeof o.transitionInAssetId === "string" ? o.transitionInAssetId : undefined,
    motion:
      o.motion && typeof o.motion === "object"
        ? {
            durationMs: Number((o.motion as { durationMs?: number }).durationMs) || 5000,
            layers: Array.isArray((o.motion as { layers?: unknown[] }).layers)
              ? (o.motion as { layers: unknown[] }).layers
                  .map(normalizeMotionLayer)
                  .filter((l): l is MotionLayer => l !== null)
              : [],
          }
        : undefined,
  };
}

export function storyFromSections(sections: unknown): InvitationStory | null {
  if (!sections) return null;
  const pick = (entry: unknown) => {
    if (!entry || typeof entry !== "object") return null;
    if ((entry as { type?: string }).type !== STORY_SECTION_TYPE) return null;
    return entry as Record<string, unknown>;
  };

  let payload: Record<string, unknown> | null = null;
  if (Array.isArray(sections)) {
    payload = pick(sections.find((s) => pick(s)));
  } else if (typeof sections === "object") {
    payload = pick(sections);
  }
  if (!payload) return null;

  const scenes = Array.isArray(payload.scenes)
    ? payload.scenes.map(normalizeScene).filter((s): s is StoryScene => s !== null)
    : [];

  return {
    type: STORY_SECTION_TYPE,
    version: STORY_SECTION_VERSION,
    enabled: payload.enabled === true,
    scenes,
  };
}

export function storyOrDefault(sections: unknown, seed?: Parameters<typeof defaultInvitationStory>[0]): InvitationStory {
  return storyFromSections(sections) ?? defaultInvitationStory(seed);
}

export function storySectionFromModel(story: InvitationStory): InvitationStory {
  return { ...story, type: STORY_SECTION_TYPE, version: STORY_SECTION_VERSION };
}