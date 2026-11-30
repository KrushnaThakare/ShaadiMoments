import type { InvitationDocument } from "@/lib/invitation/types";

interface InvitationRendererProps {
  document: InvitationDocument;
}

/**
 * Shared template engine entrypoint — renders any invitation from structured data + design tokens.
 * Template-specific layouts will register here in Phase 3.
 */
export function InvitationRenderer({ document }: InvitationRendererProps) {
  const { couple, design } = document;

  return (
    <article
      className="min-h-[32rem] px-6 py-12 text-center"
      style={{
        backgroundColor: design.backgroundColor,
        color: design.bodyColor,
        fontFamily: design.bodyFont,
      }}
    >
      <p
        className="text-sm tracking-[0.2em] uppercase"
        style={{ color: design.accentColor }}
      >
        {couple.welcomeMessage}
      </p>
      <h1
        className="mt-8 text-4xl font-semibold"
        style={{ color: design.headingColor, fontFamily: design.headingFont }}
      >
        {couple.brideName}
      </h1>
      <p className="my-2 text-2xl italic" style={{ color: design.accentColor }}>
        &
      </p>
      <h1
        className="text-4xl font-semibold"
        style={{ color: design.headingColor, fontFamily: design.headingFont }}
      >
        {couple.groomName}
      </h1>
      <p className="mt-8 text-sm tracking-widest uppercase">{couple.weddingDateDisplay}</p>
      <p className="mt-2 text-sm opacity-80">{couple.venueDisplay}</p>
      <button
        type="button"
        className="mt-10 rounded-full px-8 py-2 text-sm font-medium text-white"
        style={{ backgroundColor: design.buttonColor }}
      >
        RSVP
      </button>
    </article>
  );
}