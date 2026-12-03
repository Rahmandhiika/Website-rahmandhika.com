"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { StrideCardDemo } from "./StrideCardDemo";
import { useMotionPaused } from "./motion";

const poster = "/work/stride/card-ride-poster.webp";
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

// 11 s silent loop cut from the team's campaign film: the ride (0:38.9–0:45.6), then the App Store end card
// (0:56.6–0:59.4) held a little longer; the end fades into the start.
function RideVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ now: 0, total: 0 });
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
    <div className="preview-swap flex flex-1 flex-col overflow-hidden rounded-[20px] border border-ink/20 bg-[#0e254e]">
      {/* contain, not cover: the card can be taller than 16:9, and the end card's logo and App Store badge sit at the edges. */}
      <div className="relative aspect-video flex-1 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${poster})` }}>
        <video ref={video} src="/work/stride/card-ride.mp4" poster={poster}
          muted loop playsInline preload="auto" width={960} height={540}
          onPlaying={() => setPlaying(true)}
          onLoadedMetadata={(e) => setTime({ now: 0, total: e.currentTarget.duration })}
          onTimeUpdate={(e) => setTime({ now: e.currentTarget.currentTime, total: e.currentTarget.duration })}
          aria-label="Group ride from the Stride campaign film: a rider leaves the route and gets the off-route warning, then the signal drops and the group stays connected"
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`} />
        {time.total > 0 && (
          <>
            {/* Shows where the loop is, so a visitor can tell when it starts over. */}
            <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-bold tabular-nums text-white backdrop-blur">
              {clock(time.now)} / {clock(time.total)}
            </span>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
              <span className="block h-full bg-white transition-[width] duration-300 ease-linear" style={{ width: `${(time.now / time.total) * 100}%` }} />
            </span>
          </>
        )}
      </div>
      <p className="text-balance px-3 py-2.5 text-center text-sm font-bold text-white">From our campaign film: real app screens over a real group ride.</p>
    </div>
  );
}

export function StrideCardPreview() {
  const [trying, setTrying] = useState(false);

  return (
    <div className="relative flex flex-1 flex-col">
      {trying
        ? <div className="preview-swap flex flex-1 flex-col"><StrideCardDemo /></div>
        : <RideVideo />}
      {/* In the demo the button shrinks to an icon so it stays clear of the phones. */}
      <button type="button" onClick={() => setTrying(!trying)} aria-label={trying ? "Watch the ride" : undefined}
        className={`absolute right-3 top-3 z-20 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/90 text-sm font-bold text-ink shadow-[0_6px_16px_rgba(22,24,29,0.18)] backdrop-blur transition-transform motion-safe:hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${trying ? "" : "px-4"}`}>
        <Icon name={trying ? "replay" : "play"} size={16} />
        {!trying && "Try it yourself"}
      </button>
    </div>
  );
}
