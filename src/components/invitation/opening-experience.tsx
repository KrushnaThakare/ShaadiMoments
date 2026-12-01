"use client";

import type { InvitationDocument } from "@/lib/invitation/types";
import { findFontByFamily, fontFamilyCss } from "@/lib/invitation/fonts";
import { useEffect, useState } from "react";

interface OpeningExperienceProps {
  doc: InvitationDocument;
  onComplete: () => void;
}

export function OpeningExperience({ doc, onComplete }: OpeningExperienceProps) {
  const { opening, couple, design } = doc;
  const [visible, setVisible] = useState(
    opening.enabled && opening.style !== "direct",
  );
  const [exiting, setExiting] = useState(false);
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const headingFont = fontFamilyCss(
    design.headingFont,
    findFontByFamily(design.headingFont)?.category ?? "serif",
  );

  useEffect(() => {
    if (!opening.enabled || opening.style === "direct" || reduceMotion) {
      setVisible(false);
      onComplete();
    }
  }, [opening.enabled, opening.style, onComplete, reduceMotion]);

  if (!visible) return null;

  const finish = () => {
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 480);
  };

  const overlayClass = `fixed inset-0 z-50 flex items-center justify-center p-6 invite-opening-overlay${
    exiting ? " invite-opening-exit" : ""
  }`;

  const buttonClass =
    "mt-8 rounded-full px-8 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98]";

  if (opening.style === "mandala") {
    return (
      <div className={overlayClass} style={{ backgroundColor: design.backgroundColor }}>
        <div className="invite-opening-enter text-center">
          <div
            className="invite-mandala-ring mx-auto mb-6 h-36 w-36 rounded-full border-2"
            style={{ borderColor: design.accentColor, color: design.accentColor }}
          />
          <p className="heading-display text-2xl" style={{ color: design.headingColor, fontFamily: headingFont }}>
            {couple.brideName} & {couple.groomName}
          </p>
          <button type="button" onClick={finish} className={buttonClass} style={{ backgroundColor: design.buttonColor }}>
            Enter invitation
          </button>
        </div>
      </div>
    );
  }

  if (opening.style === "curtain") {
    return (
      <div className={`fixed inset-0 z-50 flex ${exiting ? "invite-curtain-exit" : ""}`}>
        <div className="invite-curtain h-full w-1/2" style={{ backgroundColor: design.headingColor }} />
        <div className="invite-curtain h-full w-1/2" style={{ backgroundColor: design.headingColor }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em]" style={{ color: design.accentColor }}>
            {opening.openingText ?? "You are invited"}
          </p>
          <button
            type="button"
            onClick={finish}
            className="mt-8 rounded-full border px-10 py-3 text-sm"
            style={{ borderColor: design.accentColor, color: design.headingColor }}
          >
            Enter invitation
          </button>
        </div>
      </div>
    );
  }

  if (opening.style === "envelope") {
    return (
      <div className={overlayClass} style={{ backgroundColor: design.backgroundColor }}>
        <div className="invite-opening-enter text-center">
          <div
            className="invite-envelope-wiggle mx-auto mb-6 h-32 w-48 rounded-md border-2 shadow-lg"
            style={{ borderColor: design.accentColor, backgroundColor: design.headingColor }}
          >
            <p className="pt-12 text-xs uppercase tracking-widest" style={{ color: design.backgroundColor }}>
              {opening.openingText ?? "You are invited"}
            </p>
          </div>
          <p className="heading-display text-2xl" style={{ color: design.headingColor, fontFamily: headingFont }}>
            {couple.brideName} & {couple.groomName}
          </p>
          <button type="button" onClick={finish} className={buttonClass} style={{ backgroundColor: design.buttonColor }}>
            Open invitation
          </button>
          {opening.allowSkip !== false ? (
            <button type="button" onClick={finish} className="mt-4 block w-full text-xs text-muted">
              Skip
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      className={overlayClass}
      style={{ backgroundColor: design.headingColor, color: design.backgroundColor }}
    >
      <div className="invite-opening-enter text-center">
        <p className="text-xs uppercase tracking-[0.35em] opacity-80">
          {opening.openingText ?? "Save the date"}
        </p>
        <h1 className="mt-6 text-4xl font-semibold" style={{ fontFamily: headingFont }}>
          {couple.brideName}
          <span className="mx-2 font-normal opacity-70">&</span>
          {couple.groomName}
        </h1>
        <p className="mt-4 text-sm opacity-90">{couple.weddingDateDisplay}</p>
        <button
          type="button"
          onClick={finish}
          className="mt-10 rounded-full border border-white/40 px-10 py-3 text-sm font-medium"
        >
          Enter invitation
        </button>
      </div>
    </div>
  );
}