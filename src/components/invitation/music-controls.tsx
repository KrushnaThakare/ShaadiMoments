"use client";

import type { InvitationMusic } from "@/lib/invitation/types";
import { Music2 } from "lucide-react";
import { useRef, useState } from "react";

interface MusicControlsProps {
  music?: InvitationMusic;
}

export function MusicControls({ music }: MusicControlsProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  if (!music?.enabled || !music.url) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <audio ref={audioRef} src={music.url} preload="none" />
      <button
        type="button"
        onClick={async () => {
          const el = audioRef.current;
          if (!el) return;
          if (playing) {
            el.pause();
            setPlaying(false);
          } else {
            try {
              await el.play();
              setPlaying(true);
            } catch {
              setPlaying(false);
            }
          }
        }}
        className="flex items-center gap-2 rounded-full border border-champagne bg-white/95 px-4 py-2 text-sm shadow-md"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <Music2 className="h-4 w-4" />
        {playing ? "Pause" : music.title ?? "Play music"}
      </button>
    </div>
  );
}