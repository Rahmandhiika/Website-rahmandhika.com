"use client";

import Image from "next/image";
import { ScreenComparison } from "./ScreenComparison";

export type StrideScreen = { src: string; width: number; height: number; alt: string };

// The reader flips one decision's screens between the early design and the shipped one.
export function StrideBeforeAfter({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: readonly StrideScreen[];
  after: readonly StrideScreen[];
  beforeNote: string;
  afterNote: string;
}) {
  function renderScreens(screens: readonly StrideScreen[]) {
    return (
      <div className="flex justify-center gap-3">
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
    );
  }

  return (
    <figure className="theme-light rounded-[26px] bg-[#dcecff] p-3 text-ink sm:p-4">
      <ScreenComparison
        label={`${label}: early or shipped design`}
        before={renderScreens(before)}
        after={renderScreens(after)}
        beforeNote={beforeNote}
        afterNote={afterNote}
      />
    </figure>
  );
}
