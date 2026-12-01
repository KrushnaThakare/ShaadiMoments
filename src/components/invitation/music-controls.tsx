"use client";

import type { InvitationMusic } from "@/lib/invitation/types";
import { Music2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MusicControlsProps {
  music?: InvitationMusic;
  active?: boolean;
}

export function MusicControls({ music, active = true }: MusicControlsProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onErr = () => setError("Could not load audio. Check URL or re-upload.");
    el.addEventListener("error", onErr);
    return () => el.removeEventListener("error", onErr);
  }, [music?.url]);

  if (!music?.enabled || !music.url || !active) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-xs">
      <audio ref={audioRef} src={music.url} preload="metadata" crossOrigin="anonymous" />
      <button
        type="button"
        onClick={async () => {
          const el = audioRef.current;
          if (!el) return;
          setError(null);
          if (playing) {
            el.pause();
            setPlaying(false);
          } else {
            try {
              await el.play();
              setPlaying(true);
            } catch {
              setPlaying(false);
              setError("Tap play to start music (browser policy).");
            }
          }
        }}
        className="flex w-full items-center gap-2 rounded-full border border-champagne bg-white/95 px-4 py-2 text-sm shadow-md"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <Music2 className="h-4 w-4 shrink-0" />
        <span className="truncate">{playing ? "Pause" : music.title ?? "Play music"}</span>
      </button>
      {error ? <p className="mt-1 rounded-lg bg-white/95 px-2 py-1 text-[10px] text-burgundy shadow">{error}</p> : null}
    </div>
  );
}