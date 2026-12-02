"use client";

import { Icon } from "./Icon";
import { setMotionPaused, useMotionPaused } from "./motion";

export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button type="button" onClick={() => setMotionPaused(!paused)} aria-label="Pause motion" aria-pressed={paused}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full transition hover:bg-ink/5 motion-safe:active:scale-90">
      <Icon name={paused ? "play" : "pause"} size={16} />
    </button>
  );
}
