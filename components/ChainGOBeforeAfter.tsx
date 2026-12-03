import Image from "next/image";
import { ScreenComparison } from "./ScreenComparison";

/** position: which part of a tall screen stays visible in the frame. */
type Screen = { src: string; alt: string; width: number; height: number; position?: "top" | "bottom" };

// Flips one decision between the earlier Mac screen and the revised one, in a Mac window frame.
export function ChainGOBeforeAfter({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: Screen;
  after: Screen;
  beforeNote: string;
  afterNote: string;
}) {
  function renderScreen(screen: Screen) {
    return (
      <a href={screen.src} aria-label={`Open full-size screen: ${screen.alt}`}
        className="block overflow-hidden rounded-xl bg-[#f8f5ee] shadow-[0_14px_28px_rgb(0_20_10/40%)] focus-visible:outline-2 focus-visible:outline-white">
        <span aria-hidden="true" className="flex gap-1 px-2.5 py-2"><span className="size-2 rounded-full bg-[#ff5f57]" /><span className="size-2 rounded-full bg-[#febc2e]" /><span className="size-2 rounded-full bg-[#28c840]" /></span>
        <span className="relative block aspect-[1512/1000] w-full">
          <Image src={screen.src} alt={screen.alt} fill sizes="(min-width: 1024px) 560px, 90vw" className={`object-cover ${screen.position === "bottom" ? "object-bottom" : "object-top"}`} />
        </span>
      </a>
    );
  }

  return (
    <figure className="theme-light comparison-chaingo relative isolate overflow-hidden rounded-[26px] bg-[#0a4a30] p-3 text-white sm:p-4">
      <span aria-hidden="true" className="chaingo-blob-mango" />
      <ScreenComparison
        label={`${label}: earlier or revised design`}
        before={renderScreen(before)}
        after={renderScreen(after)}
        beforeNote={<><strong className="text-white">Before: </strong>{beforeNote}</>}
        afterNote={<><strong className="text-white">After: </strong>{afterNote}</>}
      />
    </figure>
  );
}
