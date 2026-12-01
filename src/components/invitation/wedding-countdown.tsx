"use client";

import { useEffect, useState } from "react";

interface WeddingCountdownProps {
  weddingDateIso: string;
  accentColor: string;
  headingColor: string;
}

function diffParts(target: Date) {
  const now = Date.now();
  const ms = target.getTime() - now;
  if (ms <= 0) return null;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function WeddingCountdown({ weddingDateIso, accentColor, headingColor }: WeddingCountdownProps) {
  const [parts, setParts] = useState(() => diffParts(new Date(weddingDateIso)));

  useEffect(() => {
    const target = new Date(weddingDateIso);
    const tick = () => setParts(diffParts(target));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, [weddingDateIso]);

  const target = new Date(weddingDateIso);
  if (Number.isNaN(target.getTime()) || !parts) return null;

  const cells = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Minutes", value: parts.minutes },
  ];

  return (
    <div className="mx-auto mt-10 max-w-md text-center">
      <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accentColor }}>
        Counting down
      </p>
      <p className="mt-2 text-sm opacity-80" style={{ color: headingColor }}>
        {target.toLocaleDateString(undefined, { dateStyle: "long" })}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {cells.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border px-3 py-4"
            style={{ borderColor: `${accentColor}55` }}
          >
            <p className="text-2xl font-semibold" style={{ color: headingColor }}>
              {c.value}
            </p>
            <p className="text-[10px] tracking-wide uppercase opacity-70">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}