"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useMotionPlayback(durationMs: number, autoPlay = true) {
  const [timeMs, setTimeMs] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const originRef = useRef<number>(0);
  const startOffsetRef = useRef(0);

  const seek = useCallback(
    (ms: number) => {
      const clamped = Math.min(durationMs, Math.max(0, ms));
      startOffsetRef.current = clamped;
      originRef.current = typeof performance !== "undefined" ? performance.now() : 0;
      setTimeMs(clamped);
    },
    [durationMs],
  );

  useEffect(() => {
    if (!playing || durationMs <= 0) return;

    originRef.current = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - originRef.current;
      let next = startOffsetRef.current + elapsed;
      if (next >= durationMs) {
        startOffsetRef.current = 0;
        originRef.current = now;
        next = 0;
      }
      setTimeMs(next);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, durationMs]);

  return { timeMs, playing, setPlaying, seek };
}