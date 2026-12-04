"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { tools } from "@/content/tools";

// macOS-style dock: icons grow with the pointer's distance, so the row stays calm until someone explores it.
const MAX_SCALE = 1.6;
const RANGE = 170; // px from an icon's resting center where it still grows
const EASE = 0.18; // share of the remaining distance each frame covers: a soft, critically damped follow

export function ToolDock() {
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const centers = useRef<number[]>([]); // resting centers, so growing icons never move the targets
  const scales = useRef<number[]>(tools.map(() => 1));
  const pointer = useRef<number | null>(null);
  const frame = useRef(0);
  const nearest = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const target = (i: number) => {
    if (pointer.current === null) return 1;
    const t = Math.max(0, 1 - Math.abs(pointer.current - centers.current[i]) / RANGE);
    // Cosine falloff, like the real dock: neighbours lift a little, the hovered icon the most.
    return 1 + (MAX_SCALE - 1) * (0.5 - 0.5 * Math.cos(Math.PI * t));
  };

  // One animation frame loop writes sizes straight to the DOM, with no React render per mouse move.
  function tick() {
    const instant = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let moving = false;
    items.current.forEach((el, i) => {
      if (!el) return;
      const goal = target(i);
      const next = instant ? goal : scales.current[i] + (goal - scales.current[i]) * EASE;
      scales.current[i] = Math.abs(goal - next) < 0.001 ? goal : next;
      if (scales.current[i] !== goal) moving = true;
      el.style.setProperty("--s", scales.current[i].toFixed(4));
    });
    frame.current = moving ? requestAnimationFrame(tick) : 0;
  }
  const run = () => { if (!frame.current) frame.current = requestAnimationFrame(tick); };

  function move(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || !window.matchMedia?.("(min-width: 1024px)").matches) return;
    // Measure only at rest (Safari can skip pointerenter after a scroll, so this runs on the first move).
    if (centers.current.length === 0 && scales.current.every((v) => v === 1)) {
      centers.current = items.current.map((el) => (el ? el.getBoundingClientRect().left + el.offsetWidth / 2 : 0));
    }
    if (centers.current.length === 0) return;
    pointer.current = e.clientX;
    run();
    let n = 0;
    centers.current.forEach((c, i) => { if (Math.abs(e.clientX - c) < Math.abs(e.clientX - centers.current[n])) n = i; });
    if (n !== nearest.current) { nearest.current = n; setActive(n); }
  }

  function leave() {
    pointer.current = null;
    nearest.current = null;
    setActive(null);
    run();
    // Forget the centers once everything is back at rest, so a resized window is measured fresh.
    const settle = () => {
      if (pointer.current !== null) return; // back on the dock: keep the centers
      if (scales.current.every((v) => v === 1)) centers.current = [];
      else requestAnimationFrame(settle);
    };
    requestAnimationFrame(settle);
  }

  return (
    <div className="enter mx-auto mt-16 flex w-full max-w-6xl flex-col items-center gap-4 px-6 md:mt-28 md:px-12" style={{ ["--d" as string]: "200ms" }}>
      <ul aria-label="Tools I use" onPointerMove={move} onPointerLeave={leave}
        className="grid max-w-full grid-cols-6 items-end gap-2 rounded-[24px] [--base:clamp(32px,calc((100vw-128px)/6),48px)] lg:flex lg:h-[calc(var(--base)+1.5rem)] lg:[--base:56px] border border-ink/10 bg-surface/70 px-3.5 pt-3 pb-3 shadow-[0_12px_32px_rgba(22,24,29,0.08)] backdrop-blur lg:gap-2.5">
        {tools.map((tool, i) => (
          <li key={tool.name} ref={(el) => { items.current[i] = el; }} tabIndex={0} aria-label={tool.name}
            onFocus={() => setActive(i)} onBlur={() => setActive(null)}
            className="group relative size-[calc(var(--base)*var(--s,1))] shrink-0 rounded-[22%] outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2">
            <span aria-hidden="true" className={`pointer-events-none absolute -top-10 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-bold text-cream shadow-lg transition-opacity duration-150 group-hover:opacity-100 ${active === i ? "opacity-100" : "opacity-0"}`}>
              {tool.name}
            </span>
            <span aria-hidden="true" className="grid size-full place-items-center rounded-[22%] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_10px_rgba(22,24,29,0.18)] ring-1 ring-white/10" style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${tool.bg} 85%, white), ${tool.bg})` }}>
              <svg viewBox="0 0 24 24" className="size-[55%]" fill={tool.fg}><path d={tool.path} /></svg>
            </span>
          </li>
        ))}
      </ul>
      <p className="text-sm font-bold text-muted">Tools I design and build with</p>
    </div>
  );
}
