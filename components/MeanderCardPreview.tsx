"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stops = [
  { name: "The entrance", clue: "Look for the Community Area sign by the gate." },
  { name: "The garden", clue: "Find the stone feature among the trees." },
  { name: "The storefront", clue: "Spot the storefront from the reference photo." },
];

export function MeanderCardPreview() {
  const stageHeading = useRef<HTMLElement>(null);
  const interacted = useRef(false);
  const [stage, setStage] = useState<"map" | "route" | "quest" | "result">("map");
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const found = completed.includes(selected);

  useEffect(() => {
    if (interacted.current) stageHeading.current?.focus({ preventScroll: true });
  }, [stage]);

  function openRoute() {
    interacted.current = true;
    setStage("route");
  }

  function reset() {
    setCompleted([]);
    setStage("map");
  }

  return (
    <section aria-label="Meander quest preview" className="meander-preview relative isolate grid shrink-0 overflow-hidden rounded-[20px] border border-[#c7d2bf] bg-[#edf0e3] text-[#132e58]">
      {stage === "map" ? (
        <div className="meander-map relative isolate grid h-full grid-rows-[auto_1fr_auto] gap-3 p-3 sm:p-4">
          <p className="w-fit rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold shadow-sm">BSD City · Tangerang</p>
          <div className="grid place-items-center">
            <button ref={(element) => { stageHeading.current = element; }} type="button" onClick={openRoute} className="group/pin relative flex max-w-full flex-col items-center gap-2 rounded-xl px-2 py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4">
              <span aria-hidden="true" className="meander-map-pin grid size-12 place-items-center rounded-full border-[3px] border-white bg-[#174789] text-lg font-bold text-white shadow-lg">M</span>
              <span className="rounded-lg bg-white px-3 py-2 text-sm font-bold shadow-md group-hover/pin:bg-[#fce99e]">Apple Developer Academy</span>
            </button>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#13356d] px-3 py-2.5 text-white shadow-md sm:px-4">
            <div>
              <p className="text-sm font-bold">Explore The Breeze BSD</p>
              <p className="text-xs text-[#d9e5ff]">3 photo quests · Map illustration</p>
            </div>
            <button type="button" onClick={openRoute} className="min-h-11 shrink-0 rounded-lg bg-[#fce99e] px-2.5 text-xs font-bold text-[#132e58] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Start walk</button>
          </div>
        </div>
      ) : (
        <div className="meander-quest-sheet flex h-full flex-col gap-3 p-3 sm:p-4">
          <header className="flex items-center justify-between gap-2">
            <button type="button" onClick={() => setStage(stage === "route" ? "map" : "route")} className="min-h-11 rounded-lg px-2 text-xs font-bold hover:bg-white focus-visible:outline-2">
              ← {stage === "route" ? "Map" : "Quests"}
            </button>
            <p ref={(element) => { stageHeading.current = element; }} tabIndex={-1} className="text-sm font-bold">The Breeze BSD</p>
            <span className="shrink-0 text-xs font-bold">{completed.length} / {stops.length} found</span>
          </header>

          {stage === "route" ? (
            <div className="grid flex-1 grid-rows-3 gap-1.5">
              {stops.map(({name}, index) => (
                <button type="button" key={name} onClick={() => { setSelected(index); setStage("quest"); }} className="relative flex min-h-11 items-end overflow-hidden rounded-lg bg-[#20476d] px-2.5 py-1.5 text-left text-sm font-bold text-white outline-offset-2 focus-visible:outline-2">
                  <Image src={`/work/meander/card-stop-${index + 1}.webp`} alt="" fill sizes="(min-width: 768px) 440px, 85vw" className="object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="relative">{name}</span>
                  {completed.includes(index) && <span className="relative ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-[#153a37]">Found</span>}
                </button>
              ))}
            </div>
          ) : stage === "quest" ? (
            <div className="flex flex-1 flex-col justify-center gap-2">
              <div className="relative aspect-[2.7/1] overflow-hidden rounded-xl bg-[#20476d]">
                <Image src={`/work/meander/card-stop-${selected + 1}.webp`} alt={stops[selected].name} fill sizes="(min-width: 768px) 440px, 85vw" className="object-cover" />
              </div>
              <h4 className="font-bold">{stops[selected].name}</h4>
              <p className="text-sm leading-snug">{stops[selected].clue}</p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-2">
              <h4 className="font-bold">Your photo strip</h4>
              <div className="grid w-full max-w-[200px] gap-1.5 bg-[#173468] p-2 shadow-md">
                {stops.map(({name}, index) => (
                  <div key={name} className="relative aspect-[3.25/1] overflow-hidden">
                    <Image src={`/work/meander/card-stop-${index + 1}.webp`} alt={name} fill sizes="200px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {stage === "quest" && <button type="button" onClick={() => {
            if (!found) setCompleted([...completed, selected]);
            setStage("route");
          }} className="min-h-11 rounded-lg bg-[#13356d] px-3 text-sm font-bold text-white hover:bg-[#20488d] focus-visible:outline-2 focus-visible:outline-offset-2">{found ? "Back to quests" : "Use sample photo"}</button>}
          {stage === "route" && completed.length === stops.length && <button type="button" onClick={() => setStage("result")} className="min-h-11 rounded-lg bg-[#13356d] px-3 text-sm font-bold text-white hover:bg-[#20488d] focus-visible:outline-2 focus-visible:outline-offset-2">View result</button>}
          {stage === "result" && <button type="button" onClick={reset} className="min-h-11 rounded-lg bg-[#13356d] px-3 text-sm font-bold text-white hover:bg-[#20488d] focus-visible:outline-2 focus-visible:outline-offset-2">Walk again</button>}
        </div>
      )}
    </section>
  );
}
