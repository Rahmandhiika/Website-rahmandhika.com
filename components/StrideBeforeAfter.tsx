"use client";

import Image from "next/image";
import { useState } from "react";

export type StrideScreen = { src: string; width: number; height: number; alt: string };

// The reader flips one decision's screens between the early design and the shipped one.
export function StrideBeforeAfter({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: readonly StrideScreen[];
  after: readonly StrideScreen[];
  beforeNote: string;
  afterNote: string;
}) {
  const [showAfter, setShowAfter] = useState(true);
  const [touched, setTouched] = useState(false);
  const screens = showAfter ? after : before;

  return (
    <figure className="theme-light rounded-[26px] bg-[#dcecff] p-3 text-ink sm:p-4">
      <div role="group" aria-label={`${label}: early or shipped design`} className="flex w-fit rounded-full bg-white/80 p-1">
        {(["Before", "After"] as const).map((option) => {
          const active = (option === "After") === showAfter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => { setShowAfter(option === "After"); setTouched(true); }}
              className={`min-h-11 rounded-full px-5 text-sm font-bold transition-colors ${active ? "bg-[#0e254e] text-white" : "hover:bg-[#c6e7ff]"}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      <div key={String(showAfter)} className={`mt-3 flex justify-center gap-3 ${touched ? "stride-swap" : ""}`}>
        {screens.map((screen) => (
          <a key={screen.src} href={screen.src} aria-label={`Open full-size screen: ${screen.alt}`} className="min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-ink">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="(min-width: 1024px) 190px, 42vw"
              className="h-[clamp(15rem,62vw,24rem)] w-auto max-w-full rounded-xl border border-ink/20 object-contain"
            />
          </a>
        ))}
      </div>
      <figcaption aria-live="polite" className="mt-3 text-sm leading-relaxed text-muted">{showAfter ? afterNote : beforeNote}</figcaption>
    </figure>
  );
}
