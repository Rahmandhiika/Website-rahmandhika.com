"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { useMotionPaused } from "./motion";

const prototypeUrl = "https://www.figma.com/proto/9ewKuUdZPBZ7qSvd6qEPG8/Challenge-4?node-id=2633-2882&p=f&viewport=-1761%2C177%2C0.05&t=5ZqCd068k9LDb9WX-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2633%3A2882&page-id=0%3A1";

// Final hi-fi screens from the team's Figma prototype, exported from the final presentation.
const steps = [
  {
    label: "Find",
    caption: "Spot a quest pin near you on the map.",
    src: "/work/meander/markers-after.webp",
    alt: "Meander map of The Breeze BSD with a labelled quest pin and an event pin",
  },
  {
    label: "Quest",
    caption: "Finish three photo quests, in order.",
    src: "/work/meander/quests-after.webp",
    alt: "The Breeze BSD route with three completed photo quests",
  },
  {
    label: "Keep",
    caption: "Take home a photo strip of the walk.",
    src: "/work/meander/reward-after.webp",
    alt: "Quest reward: a blue photo strip made from the three quest photos",
  },
] as const;

export function MeanderCardPreview() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const paused = useMotionPaused();
  const auto = !touched && !paused;

  useEffect(() => {
    if (!auto || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((step) => (step + 1) % steps.length), 3200);
    return () => clearTimeout(timer);
  }, [active, auto]);

  return (
    <section aria-label="Meander quest preview" className="relative isolate flex min-h-[clamp(442px,36vw,490px)] flex-1 shrink-0 flex-col overflow-hidden rounded-[20px] bg-[#163a8c] text-white">
      <span aria-hidden="true" className="meander-blob-sun" />
      <span aria-hidden="true" className="meander-blob-coral" />

      <div className="flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="flex min-w-0 items-center gap-2">
          <Image src="/work/meander/app-icon.webp" alt="Meander logo" width={36} height={36} className="size-9 shrink-0 rounded-[10px] bg-white" />
          <p className="min-w-0 text-xs leading-tight font-bold">The Breeze BSD<span className="block font-medium text-[#cfdcff]">iPhone prototype</span></p>
        </div>
        <a href={prototypeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-white px-3.5 text-xs font-bold text-[#163a8c] shadow-sm transition hover:bg-[#fce99e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Figma prototype
          <Icon name="arrowUpRight" size={14} />
        </a>
      </div>

      <div className="relative min-h-0 flex-1">
        {steps.map((step, index) => (
          <Image
            key={step.src}
            src={step.src}
            alt={step.alt}
            width={600}
            height={1227}
            sizes="200px"
            aria-hidden={index !== active}
            className={`absolute inset-0 size-full object-contain drop-shadow-[0_14px_22px_rgb(8_20_60/45%)] transition-[opacity,translate] duration-500 motion-reduce:transition-none ${index === active ? "opacity-100" : "translate-y-2 opacity-0"}`}
          />
        ))}
      </div>

      <div className="p-3 sm:p-4">
        <p aria-live={auto ? "off" : "polite"} className="mx-auto mb-2 w-fit rounded-full bg-[#163a8c] px-3 py-1 text-center text-sm font-bold text-balance">{steps[active].caption}</p>
        <div role="group" aria-label="Walk through Meander" className="grid grid-cols-3 gap-1.5 rounded-2xl bg-white/15 p-1">
          {steps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              aria-pressed={index === active}
              onClick={() => { setActive(index); setTouched(true); }}
              className={`relative min-h-11 overflow-hidden rounded-xl text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${index === active ? "bg-[#fce99e] text-[#132e58]" : "text-white hover:bg-white/15"}`}
            >
              <span aria-hidden="true" className="mr-1 opacity-70">{index + 1}</span>{step.label}
              {index === active && auto && <span key={active} aria-hidden="true" className="meander-step-timer absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#132e58]/50" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
