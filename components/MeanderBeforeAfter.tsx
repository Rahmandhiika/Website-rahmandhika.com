"use client";

import Image from "next/image";
import { useState } from "react";

type Screen = { src: string; alt: string };

// Flips one decision between the screen people tested on 7 July and the revised one.
export function MeanderBeforeAfter({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: Screen;
  after: Screen;
  beforeNote: string;
  afterNote: string;
}) {
  const [showAfter, setShowAfter] = useState(true);
  const [touched, setTouched] = useState(false);
  const screen = showAfter ? after : before;

  return (
    <figure className="theme-light relative isolate overflow-hidden rounded-[26px] bg-[#163a8c] p-3 text-white sm:p-4">
      <span aria-hidden="true" className="meander-blob-sun" />
      <div role="group" aria-label={`${label}: tested or revised design`} className="flex w-fit rounded-full bg-white/15 p-1">
        {(["Before", "After"] as const).map((option) => {
          const active = (option === "After") === showAfter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => { setShowAfter(option === "After"); setTouched(true); }}
              className={`min-h-11 rounded-full px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-white ${active ? "bg-[#fce99e] text-[#132e58]" : "hover:bg-white/15"}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      <a key={screen.src} href={screen.src} aria-label={`Open full-size screen: ${screen.alt}`} className={`mx-auto mt-3 block w-fit rounded-[2rem] focus-visible:outline-2 focus-visible:outline-white ${touched ? "stride-swap" : ""}`}>
        <Image src={screen.src} alt={screen.alt} width={600} height={1227} sizes="220px"
          className="h-[clamp(20rem,70vw,28rem)] w-auto drop-shadow-[0_14px_22px_rgb(8_20_60/45%)]" />
      </a>
      <figcaption aria-live="polite" className="mt-3 rounded-2xl bg-[#10307a] px-3 py-2 text-sm leading-relaxed text-[#e4ebff]">
        <span className="font-bold text-white">{showAfter ? "After: " : "Before: "}</span>{showAfter ? afterNote : beforeNote}
      </figcaption>
    </figure>
  );
}
