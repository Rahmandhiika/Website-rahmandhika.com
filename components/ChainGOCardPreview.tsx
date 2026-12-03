"use client";

import Image from "next/image";
import { useState } from "react";

// Real artifacts only: the prototype photo and the team's Figma screens, re-exported with the partner's name removed.
const steps = [
  {
    label: "Sense",
    tag: "In the cargo",
    caption: "A sensor unit rides with the mangoes.",
    src: "/work/chaingo/iot-simulation.webp",
    alt: "Prototype sensor unit beside mangoes inside an insulated container, with the cab unit next to it",
    width: 1206,
    height: 1082,
  },
  {
    label: "Days left",
    tag: "3 → 1",
    caption: "Each crate’s readings become days left.",
    src: "/work/chaingo/card-days.webp",
    alt: "Crate list: KRT-01 has 13 days left, KRT-02 has 5 and is ripe, KRT-03 has 3 and is overripe",
    width: 661,
    height: 832,
  },
  {
    label: "Priority",
    tag: "Mac",
    caption: "The Mac puts the most urgent crate first.",
    src: "/work/chaingo/card-priority.webp",
    alt: "Mac home screen hero: act now, 13 days left on the crate that runs out first, caused by high gas, with a button to open truck TRK-09",
    width: 724,
    height: 388,
  },
  {
    label: "Act",
    tag: "iPhone",
    caption: "The truck assistant sees what to check.",
    src: "/work/chaingo/iphone-alerts.webp",
    alt: "iPhone in-transit screen with alerts for temperature 17.3 °C, humidity 72% and gas 1.24 ppm, each with what to check and a handled button",
    width: 402,
    height: 874,
  },
] as const;

const readings = ["17.3 °C", "72%", "1.24 ppm"];

export function ChainGOCardPreview() {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="Chain-Go delivery preview" className="relative isolate flex min-h-[clamp(442px,36vw,490px)] flex-1 shrink-0 flex-col overflow-hidden rounded-[20px] bg-[#0a4a30] text-white">
      <span aria-hidden="true" className="chaingo-blob-mango" />
      <span aria-hidden="true" className="chaingo-blob-leaf" />

      <div className="flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="flex min-w-0 items-center gap-2">
          <Image src="/work/chaingo/app-icon.webp" alt="Chain-Go logo" width={36} height={36} className="size-9 shrink-0 rounded-[10px] bg-white" />
          <p className="min-w-0 text-xs leading-tight font-bold">Mango delivery<span className="block font-medium text-[#c9e6d3]">Truck sensors · Mac · iPhone</span></p>
        </div>
        <p className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold">{steps[active].tag}</p>
      </div>

      <div className="relative min-h-0 flex-1">
        {steps.map((step, index) => {
          const shown = index === active;
          const fade = `chaingo-preview-screen ${shown ? "opacity-100" : "opacity-0"}`;
          if (index === 0) return (
            <figure key={step.src} aria-hidden={!shown} className={`absolute inset-x-3 inset-y-0 overflow-hidden rounded-2xl sm:inset-x-4 ${fade}`}>
              <Image src={step.src} alt={step.alt} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
              <ul aria-label="Crate readings" className="absolute inset-x-2 bottom-2 flex flex-wrap gap-1.5">
                {readings.map((reading) => (
                  <li key={reading} className="flex items-center gap-1.5 rounded-full bg-[#0a4a30]/90 px-2.5 py-1 text-xs font-bold">
                    <span aria-hidden="true" className="chaingo-signal size-1.5 rounded-full bg-[#9fe0b4]" />{reading}
                  </li>
                ))}
              </ul>
            </figure>
          );
          if (index === 2) return (
            <figure key={step.src} aria-hidden={!shown} className={`absolute inset-x-3 top-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-[#f8f5ee] shadow-[0_14px_28px_rgb(0_20_10/40%)] chaingo-preview-screen sm:inset-x-4 ${shown ? "opacity-100" : "opacity-0"}`}>
              <div aria-hidden="true" className="flex gap-1 px-2.5 py-2"><span className="size-2 rounded-full bg-[#ff5f57]" /><span className="size-2 rounded-full bg-[#febc2e]" /><span className="size-2 rounded-full bg-[#28c840]" /></div>
              <Image src={step.src} alt={step.alt} width={step.width} height={step.height} sizes="(min-width: 768px) 420px, 90vw" className="h-auto w-full" />
            </figure>
          );
          return (
            <Image key={step.src} src={step.src} alt={step.alt} width={step.width} height={step.height} sizes="240px" aria-hidden={!shown}
              className={`absolute inset-0 size-full object-contain drop-shadow-[0_14px_22px_rgb(0_20_10/45%)] ${fade}`} />
          );
        })}
      </div>

      <div className="p-3 sm:p-4">
        <p aria-live="polite" className="mx-auto mb-2 w-fit rounded-full bg-[#0a4a30] px-3 py-1 text-center text-sm font-bold text-balance">{steps[active].caption}</p>
        <div role="group" aria-label="Walk through Chain-Go" className="grid grid-cols-4 gap-1 rounded-2xl bg-white/15 p-1">
          {steps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`min-h-11 cursor-pointer rounded-xl px-1 text-xs font-bold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${index === active ? "bg-[#ffae73] text-[#3d1d08]" : "text-white hover:bg-white/15"}`}
            >
              <span aria-hidden="true" className="mr-1 opacity-70">{index + 1}</span>{step.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
