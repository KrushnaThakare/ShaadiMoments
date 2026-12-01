"use client";

import type { InvitationDocument } from "@/lib/invitation/types";
import { useEffect, useState } from "react";

interface OpeningExperienceProps {
  doc: InvitationDocument;
  onComplete: () => void;
}

export function OpeningExperience({ doc, onComplete }: OpeningExperienceProps) {
  const { opening, couple, design } = doc;
  const [done, setDone] = useState(!opening.enabled || opening.style === "direct");
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!opening.enabled || opening.style === "direct" || reduceMotion) {
      setDone(true);
      onComplete();
    }
  }, [opening.enabled, opening.style, onComplete, reduceMotion]);

  if (done) return null;

  const finish = () => {
    setDone(true);
    onComplete();
  };

  if (opening.style === "envelope") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{ backgroundColor: design.backgroundColor }}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-6 h-32 w-48 rounded-md border-2 shadow-lg"
            style={{ borderColor: design.accentColor, backgroundColor: design.headingColor }}
          >
            <p
              className="pt-12 text-xs uppercase tracking-widest"
              style={{ color: design.backgroundColor }}
            >
              {opening.openingText ?? "You are invited"}
            </p>
          </div>
          <p
            className="heading-display text-2xl"
            style={{ color: design.headingColor, fontFamily: design.headingFont }}
          >
            {couple.brideName} & {couple.groomName}
          </p>
          <button
            type="button"
            onClick={finish}
            className="mt-8 rounded-full px-8 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: design.buttonColor }}
          >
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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 text-center"
      style={{ backgroundColor: design.headingColor, color: design.backgroundColor }}
    >
      <p className="text-xs uppercase tracking-[0.35em] opacity-80">
        {opening.openingText ?? "Save the date"}
      </p>
      <h1 className="mt-6 text-4xl font-semibold" style={{ fontFamily: design.headingFont }}>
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
  );
}