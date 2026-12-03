"use client";

import { useState, type ReactNode } from "react";

const options = ["Before", "After"] as const;

export function ScreenComparison({ label, before, after, beforeNote, afterNote }: {
  label: string;
  before: ReactNode;
  after: ReactNode;
  beforeNote: ReactNode;
  afterNote: ReactNode;
}) {
  const [selected, setSelected] = useState<"Before" | "After">("After");
  const panels = { Before: before, After: after };
  const notes = { Before: beforeNote, After: afterNote };

  return (
    <>
      <div role="group" aria-label={label} data-selected={selected} className="comparison-control">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={selected === option} onClick={() => setSelected(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="mt-3 grid">
        {options.map((option) => (
          <div key={option} className="comparison-panel" inert={selected !== option} aria-hidden={selected !== option}>
            {panels[option]}
          </div>
        ))}
      </div>
      <figcaption aria-live="polite" className="comparison-caption mt-3 grid text-sm leading-relaxed">
        {options.map((option) => (
          <span key={option} className={selected === option ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}>
            {notes[option]}
          </span>
        ))}
      </figcaption>
    </>
  );
}
