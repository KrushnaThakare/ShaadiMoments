import type { InvitationSettings } from "@/lib/invitation/types";

export type RsvpSettings = Pick<
  InvitationSettings,
  | "rsvpEnabled"
  | "requireEmail"
  | "collectPhone"
  | "collectMealPreference"
  | "collectDietaryNotes"
  | "maxAttendeeCount"
  | "rsvpDeadline"
  | "rsvpIntro"
  | "rsvpConfirmationMessage"
>;

export function rsvpSettingsFromInvitationSettings(settings: unknown): RsvpSettings {
  if (!settings || typeof settings !== "object") return { rsvpEnabled: true };
  return settings as RsvpSettings;
}

export function isRsvpOpen(settings: RsvpSettings): boolean {
  if (settings.rsvpEnabled === false) return false;
  if (!settings.rsvpDeadline) return true;
  const deadline = new Date(settings.rsvpDeadline);
  if (Number.isNaN(deadline.getTime())) return true;
  return Date.now() <= deadline.getTime();
}