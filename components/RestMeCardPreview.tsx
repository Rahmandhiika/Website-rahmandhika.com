"use client";

import { useEffect, useRef, useState } from "react";
import { RestMeCardGame } from "./RestMeCardGame";
import { Icon } from "./Icon";
import { useMotionPaused } from "./motion";

const poster = "/work/restme/card-gameplay-poster.webp";

function GameplayVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return el.pause();
    // Safari only autoplays when the muted flag is set before play().
    el.muted = true;
    el.play()?.catch(() => {});
  }, [paused]);

  return (
    <div className="preview-swap flex flex-1 flex-col overflow-hidden rounded-[20px] border border-ink/20 bg-[#20150f]">
      <div className="relative aspect-[655/488] flex-1 bg-[#683b2c] bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }}>
        <video ref={video} src="/work/restme/card-gameplay.mp4" poster={poster}
          muted loop playsInline preload="auto" width={1200} height={838}
          onPlaying={() => setPlaying(true)}
          aria-label="RestMe gameplay recorded in the iOS Simulator: tap the ingredients, grill the patty, drag the burger to the monster"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`} />
      </div>
      <p className="px-3 py-2.5 text-center text-sm font-bold text-white">Real gameplay from the iOS app.</p>
    </div>
  );
}

export function RestMeCardPreview() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative flex flex-1 flex-col">
      {playing
        ? <div className="preview-swap flex flex-1 flex-col"><RestMeCardGame /></div>
        : <GameplayVideo />}
      <button type="button" onClick={() => setPlaying(!playing)}
        className="absolute right-3 top-3 z-20 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-white/90 px-4 text-sm font-bold text-ink shadow-[0_6px_16px_rgba(22,24,29,0.18)] backdrop-blur transition-transform motion-safe:hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        <Icon name={playing ? "replay" : "play"} size={16} />
        {playing ? "Watch gameplay" : "Try it yourself"}
      </button>
    </div>
  );
}
