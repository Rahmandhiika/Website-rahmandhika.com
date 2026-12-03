"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icon";

// The YouTube player (and its cookies) loads only after the visitor chooses to watch.
export function StrideFilm() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#0e254e]">
        {playing ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/rUDv4nMnWU0?autoplay=1&rel=0"
            title="Stride campaign film"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
            <Image src="/work/stride/film-poster.webp" alt="Three Stride team riders side by side on a tree-lined road, the opening of the campaign film" width={1280} height={720} sizes="(min-width: 1024px) 900px, 95vw" className="h-full w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-[#0e254e]/25 transition-colors group-hover:bg-[#0e254e]/10">
              <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-[#0e254e] shadow-lg transition-transform motion-safe:group-hover:scale-105">
                <Icon name="play" size={18} /> Watch the 1-minute film
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">Campaign film by Team Sop Ayam. I designed and edited it, and I ride in it. The app screens are Simulator recordings, animated over real footage. Plays on YouTube.</figcaption>
    </figure>
  );
}
