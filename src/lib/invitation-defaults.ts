import { defaultInvitationDocument } from "@/lib/invitation/defaults";

export function buildInitialInvitationPayload(templateSlug?: string | null) {
  const doc = {
    ...defaultInvitationDocument,
    templateSlug: templateSlug ?? defaultInvitationDocument.templateSlug,
  };

  return {
    couple: doc.couple,
    family: {},
    wedding: {},
    design: doc.design,
    sections: [],
    opening: {},
    settings: { templateSlug: doc.templateSlug },
  };
}