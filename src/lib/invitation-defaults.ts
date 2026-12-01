import { defaultInvitationDocument } from "@/lib/invitation/defaults";
import { payloadFromDocument } from "@/lib/invitation/db-mapper";

export function buildInitialInvitationPayload(templateSlug?: string | null) {
  const doc = {
    ...defaultInvitationDocument,
    templateSlug: templateSlug ?? defaultInvitationDocument.templateSlug,
    settings: {
      ...defaultInvitationDocument.settings,
      templateSlug: templateSlug ?? defaultInvitationDocument.templateSlug,
    },
  };

  return payloadFromDocument(doc);
}