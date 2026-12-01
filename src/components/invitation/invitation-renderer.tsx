import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";
import { isLocalInviteImageUrl } from "@/lib/image-url";
import Image from "next/image";

interface InvitationRendererProps {
  document: InvitationDocument;
  events?: EditorEventItem[];
  gallery?: GalleryImage[];
  showRsvp?: boolean;
  hideOpeningBanner?: boolean;
}

export function InvitationRenderer({
  document: doc,
  events = [],
  gallery = [],
  showRsvp = true,
  hideOpeningBanner = false,
}: InvitationRendererProps) {
  const { couple, design, family, opening } = doc;
  const visibleEvents = events.filter((e) => e.visible);
  const displayName =
    couple.coupleDisplayName?.trim() ||
    `${couple.brideName} & ${couple.groomName}`;

  return (
    <article
      className="min-h-[32rem] px-6 py-12"
      style={{
        backgroundColor: design.backgroundColor,
        color: design.bodyColor,
        fontFamily: design.bodyFont,
        borderColor: design.borderColor ?? design.accentColor,
      }}
    >
      {!hideOpeningBanner && opening.enabled && opening.style !== "direct" ? (
        <p
          className="mb-6 text-center text-xs tracking-[0.25em] uppercase"
          style={{ color: design.accentColor }}
        >
          {opening.openingText ?? "You are invited"} · {opening.style}
        </p>
      ) : null}

      <p
        className="text-center text-sm tracking-[0.15em] uppercase"
        style={{ color: design.accentColor }}
      >
        {couple.welcomeMessage}
      </p>

      <h1
        className="mt-8 text-center text-4xl font-semibold"
        style={{ color: design.headingColor, fontFamily: design.headingFont }}
      >
        {displayName}
      </h1>

      {couple.loveStory ? (
        <p className="mx-auto mt-6 max-w-lg text-center text-sm leading-relaxed opacity-90">
          {couple.loveStory}
        </p>
      ) : null}

      <p className="mt-8 text-center text-sm tracking-widest uppercase">
        {couple.weddingDateDisplay}
      </p>
      <p className="mt-2 text-center text-sm opacity-80">{couple.venueDisplay}</p>

      {family.showFamily !== false && family.familyIntroduction ? (
        <p className="mx-auto mt-8 max-w-md text-center text-sm italic opacity-85">
          {family.familyIntroduction}
        </p>
      ) : null}

      {gallery.length > 0 ? (
        <div className="mx-auto mt-10 max-w-lg">
          <p
            className="mb-4 text-center text-xs font-semibold tracking-wide uppercase"
            style={{ color: design.headingColor }}
          >
            Gallery
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((item) => (
              <figure key={item.id} className="overflow-hidden rounded-lg">
                <Image
                  src={item.url}
                  alt={item.caption ?? "Wedding photo"}
                  width={240}
                  height={240}
                  className="aspect-square h-auto w-full object-cover"
                  unoptimized={isLocalInviteImageUrl(item.url)}
                />
                {item.caption ? (
                  <figcaption className="mt-1 text-center text-xs opacity-80">{item.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </div>
      ) : null}

      {visibleEvents.length > 0 ? (
        <div className="mx-auto mt-10 max-w-md space-y-3 border-t pt-8" style={{ borderColor: design.borderColor }}>
          <p className="text-center text-xs font-semibold tracking-wide uppercase" style={{ color: design.headingColor }}>
            Wedding events
          </p>
          {visibleEvents.map((ev) => (
            <div
              key={ev.id}
              className="rounded-lg border px-4 py-3 text-sm"
              style={{ borderColor: design.borderColor ?? `${design.accentColor}55` }}
            >
              <p className="font-medium" style={{ color: design.headingColor }}>
                {ev.name}
                {ev.category ? (
                  <span className="ml-2 text-xs font-normal opacity-70">({ev.category})</span>
                ) : null}
              </p>
              {ev.venueName ? <p className="mt-1 opacity-80">{ev.venueName}</p> : null}
              {ev.startTime ? <p className="text-xs opacity-70">{ev.startTime}</p> : null}
            </div>
          ))}
        </div>
      ) : null}

      {showRsvp && doc.settings.rsvpEnabled !== false ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            className="rounded-full px-8 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: design.buttonColor }}
          >
            RSVP
          </button>
        </div>
      ) : null}
    </article>
  );
}