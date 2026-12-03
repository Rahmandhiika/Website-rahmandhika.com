"use client";

import Image from "next/image";
import { ScreenComparison } from "./ScreenComparison";

type Screen = { src: string; alt: string };

// Flips one decision between the screen people tested on 7 July and the revised one.
export function MeanderBeforeAfter({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: Screen;
  after: Screen;
  beforeNote: string;
  afterNote: string;
}) {
  function renderScreen(screen: Screen) {
    return (
      <a href={screen.src} aria-label={`Open full-size screen: ${screen.alt}`} className="mx-auto block w-fit max-w-full rounded-[2rem] focus-visible:outline-2 focus-visible:outline-white">
        <Image src={screen.src} alt={screen.alt} width={600} height={1227} sizes="220px"
          className="h-[clamp(20rem,70vw,28rem)] w-auto max-w-full object-contain drop-shadow-[0_14px_22px_rgb(8_20_60/45%)]" />
      </a>
    );
  }

  return (
    <figure className="theme-light comparison-meander relative isolate overflow-hidden rounded-[26px] bg-[#163a8c] p-3 text-white sm:p-4">
      <span aria-hidden="true" className="meander-blob-sun" />
      <ScreenComparison
        label={`${label}: tested or revised design`}
        before={renderScreen(before)}
        after={renderScreen(after)}
        beforeNote={<><strong className="text-white">Before: </strong>{beforeNote}</>}
        afterNote={<><strong className="text-white">After: </strong>{afterNote}</>}
      />
    </figure>
  );
}
