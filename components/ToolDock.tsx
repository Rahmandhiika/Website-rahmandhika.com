"use client";

import { useRef, useState, type PointerEvent } from "react";
import { tools } from "@/content/tools";

// macOS-style dock: icons grow with the pointer's distance, so the row stays calm until someone explores it.
const MAX_SCALE = 1.55;
const RANGE = 140; // px from an icon's resting center where it still grows

export function ToolDock() {
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const centers = useRef<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  // Magnify only on one-row desktop layouts. Reduced motion still magnifies, just without the easing (see the li classes).
  const still = () => !window.matchMedia?.("(min-width: 1024px)").matches;

  function scaleAll(x: number | null) {
    items.current.forEach((el, i) => {
      if (!el) return;
      const d = x === null ? RANGE : Math.abs(x - centers.current[i]);
      const t = Math.max(0, 1 - d / RANGE);
      // Cosine falloff, like the real dock: neighbours lift a little, the hovered icon the most.
      el.style.setProperty("--s", String(1 + (MAX_SCALE - 1) * (0.5 - 0.5 * Math.cos(Math.PI * t))));
    });
  }

  // Resting centers, measured while every icon is at rest, keep the math stable while widths change.
  function measure() {
    centers.current = items.current.map((el) => (el ? el.getBoundingClientRect().left + el.offsetWidth / 2 : 0));
  }

  function move(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || still()) return;
    // Safari skips pointerenter when the page scrolls the dock under a still cursor, so measure on the first move too.
    if (centers.current.length === 0) measure();
    scaleAll(e.clientX);
    let nearest = 0;
    centers.current.forEach((c, i) => { if (Math.abs(e.clientX - c) < Math.abs(e.clientX - centers.current[nearest])) nearest = i; });
    setActive(nearest);
  }

  function leave() {
    scaleAll(null);
    centers.current = [];
    setActive(null);
  }

  return (
    <div className="enter mx-auto mt-16 flex w-full max-w-6xl flex-col items-center gap-4 px-6 md:mt-28 md:px-12" style={{ ["--d" as string]: "200ms" }}>
      <ul aria-label="Tools I use" onPointerMove={move} onPointerLeave={leave}
        className="grid max-w-full grid-cols-6 items-end gap-2 rounded-[24px] [--base:clamp(32px,calc((100vw-128px)/6),48px)] lg:flex lg:h-[calc(var(--base)+1.5rem)] lg:[--base:56px] border border-ink/10 bg-surface/70 px-3.5 pt-3 pb-3 shadow-[0_12px_32px_rgba(22,24,29,0.08)] backdrop-blur lg:gap-2.5">
        {tools.map((tool, i) => (
          <li key={tool.name} ref={(el) => { items.current[i] = el; }} tabIndex={0} aria-label={tool.name}
            onFocus={() => setActive(i)} onBlur={() => setActive(null)}
            className="group relative size-[calc(var(--base)*var(--s,1))] shrink-0 rounded-[22%] outline-none transition-[width,height] duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2">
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
