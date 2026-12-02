"use client";

import { Icon } from "./Icon";
import { setMotionPaused, useMotionPaused } from "./motion";

// Stops the looping project demos (WCAG 2.2.2). Everything else only moves with the visitor.
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button type="button" onClick={() => setMotionPaused(!paused)} aria-pressed={paused}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-bold transition hover:border-ink/40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-cream">
      <Icon name={paused ? "play" : "pause"} size={14} />
      Pause animations
    </button>
  );
}
