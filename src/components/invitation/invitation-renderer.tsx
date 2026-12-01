import { InviteImage } from "@/components/invitation/invite-image";
import { WeddingCountdown } from "@/components/invitation/wedding-countdown";
import { eventCategoryIcon, googleMapsSearchUrl } from "@/lib/invitation/event-icons";
import { findFontByFamily, fontFamilyCss } from "@/lib/invitation/fonts";
import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";

interface InvitationRendererProps {
  document: InvitationDocument;
  events?: EditorEventItem[];
  gallery?: GalleryImage[];
  showRsvp?: boolean;
  hideOpeningBanner?: boolean;
  /** When false, only supplemental sections (events, gallery, countdown, family). */
  showHero?: boolean;
}

export function InvitationRenderer({
  document: doc,
  events = [],
  gallery = [],
  showRsvp = true,
  hideOpeningBanner = false,
  showHero = true,
}: InvitationRendererProps) {
  const { couple, design, family, opening, wedding } = doc;
  const visibleEvents = events.filter((e) => e.visible);
  const displayName =
    couple.coupleDisplayName?.trim() ||
    `${couple.brideName} & ${couple.groomName}`;

  const headingFont = fontFamilyCss(
    design.headingFont,
    findFontByFamily(design.headingFont)?.category ?? "serif",
  );
  const bodyFont = fontFamilyCss(
    design.bodyFont,
    findFontByFamily(design.bodyFont)?.category ?? "sans",
  );

  return (
    <article
      className="min-h-[32rem] px-6 py-12"
      style={{
        backgroundColor: design.backgroundColor,
        color: design.bodyColor,
        fontFamily: bodyFont,
        borderColor: design.borderColor ?? design.accentColor,
      }}
    >
      {showHero && !hideOpeningBanner && opening.enabled && opening.style !== "direct" ? (
        <p
          className="mb-6 text-center text-xs tracking-[0.25em] uppercase"
          style={{ color: design.accentColor }}
        >
          {opening.openingText ?? "You are invited"}
        </p>
      ) : null}

      {showHero ? (
        <>
          <p
            className="text-center text-sm tracking-[0.15em] uppercase"
            style={{ color: design.accentColor, fontFamily: bodyFont }}
          >
            {couple.welcomeMessage}
          </p>

          <h1
            className="mt-8 text-center text-4xl font-semibold"
            style={{ color: design.headingColor, fontFamily: headingFont }}
          >
            {displayName}
          </h1>

          {couple.loveStory ? (
            <p className="mx-auto mt-6 max-w-lg text-center text-sm leading-relaxed opacity-90">
              {couple.loveStory}
            </p>
          ) : null}

          <p className="mt-8 text-center text-sm tracking-widest uppercase">{couple.weddingDateDisplay}</p>
          <p className="mt-2 text-center text-sm opacity-80">{couple.venueDisplay}</p>
        </>
      ) : null}

      {doc.settings.showCountdown !== false && wedding.weddingDateIso ? (
        <WeddingCountdown
          weddingDateIso={wedding.weddingDateIso}
          accentColor={design.accentColor}
          headingColor={design.headingColor}
        />
      ) : null}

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
                <InviteImage
                  src={item.url}
                  alt={item.caption ?? "Wedding photo"}
                  width={240}
                  height={240}
                  className="aspect-square h-auto w-full object-cover"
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
          {visibleEvents.map((ev) => {
            const Icon = eventCategoryIcon(ev.category);
            const mapHref =
              ev.mapsUrl?.trim() ||
              (ev.venueName || ev.address
                ? googleMapsSearchUrl(ev.venueName ?? "Venue", ev.address)
                : null);
            return (
              <div
                key={ev.id}
                className="flex gap-3 rounded-lg border px-4 py-3 text-sm"
                style={{ borderColor: design.borderColor ?? `${design.accentColor}55` }}
              >
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${design.accentColor}22`, color: design.accentColor }}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium" style={{ color: design.headingColor }}>
                    {ev.name}
                  </p>
                  {ev.category ? <p className="text-xs opacity-70">{ev.category}</p> : null}
                  {ev.venueName ? <p className="mt-1 opacity-80">{ev.venueName}</p> : null}
                  {ev.startTime ? <p className="text-xs opacity-70">{ev.startTime}</p> : null}
                  {mapHref ? (
                    <a
                      href={mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium underline"
                      style={{ color: design.buttonColor }}
                    >
                      <Icon className="h-3 w-3" />
                      Open location
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {showRsvp && doc.settings.rsvpEnabled !== false ? (
        <div className="mt-10 text-center">
          <a
            href="#rsvp"
            className="inline-block rounded-full px-8 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: design.buttonColor }}
          >
            RSVP
          </a>
        </div>
      ) : null}
    </article>
  );
}