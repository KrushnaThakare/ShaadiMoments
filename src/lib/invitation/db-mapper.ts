import { defaultInvitationDocument } from "./defaults";
import type { EditorEventItem, InvitationDocument } from "./types";
import type { Invitation, InvitationEvent } from "@prisma/client";

function asObject(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export function documentFromInvitation(row: Invitation): InvitationDocument {
  const couple = { ...defaultInvitationDocument.couple, ...asObject(row.couple) };
  const family = { ...defaultInvitationDocument.family, ...asObject(row.family) };
  const wedding = { ...defaultInvitationDocument.wedding, ...asObject(row.wedding) };
  const design = { ...defaultInvitationDocument.design, ...asObject(row.design) };
  const opening = { ...defaultInvitationDocument.opening, ...asObject(row.opening) };
  const settings = { ...defaultInvitationDocument.settings, ...asObject(row.settings) };

  const templateSlug =
    (settings.templateSlug as string) ?? defaultInvitationDocument.templateSlug;

  return {
    templateSlug,
    couple: couple as InvitationDocument["couple"],
    family: family as InvitationDocument["family"],
    wedding: wedding as InvitationDocument["wedding"],
    design: design as InvitationDocument["design"],
    opening: opening as InvitationDocument["opening"],
    settings: settings as InvitationDocument["settings"],
  };
}

export function eventToEditorItem(e: InvitationEvent): EditorEventItem {
  return {
    id: e.id,
    name: e.name,
    category: e.category,
    eventDate: e.eventDate?.toISOString() ?? null,
    startTime: e.startTime,
    venueName: e.venueName,
    address: e.address,
    mapsUrl: e.mapsUrl,
    visible: e.visible,
    sortOrder: e.sortOrder,
  };
}

export function payloadFromDocument(doc: InvitationDocument) {
  return {
    couple: doc.couple,
    family: doc.family,
    wedding: doc.wedding,
    design: doc.design,
    opening: doc.opening,
    settings: { ...doc.settings, templateSlug: doc.templateSlug },
  };
}