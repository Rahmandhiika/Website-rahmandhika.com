"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stops = [
  { name: "Quest 1", clue: "Find this spot and take a picture in front of the river. Do you know what is the name of the river?" },
  { name: "Quest 2", clue: "Explore the same spot and recreate the photo with the same pose." },
  { name: "Quest 3", clue: "Explore the same spot and recreate the photo with the same pose." },
];

export function MeanderCardPreview() {
  const stageHeading = useRef<HTMLElement>(null);
  const interacted = useRef(false);
  const [stage, setStage] = useState<"map" | "route" | "quest" | "result" | "video">("map");
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState(0);
  const found = selected < completed;

  useEffect(() => {
    if (interacted.current) stageHeading.current?.focus({ preventScroll: true });
  }, [stage]);

  function openRoute() {
    interacted.current = true;
    setStage("route");
  }

  function reset() {
    setCompleted(0);
    setStage("map");
  }

  return (
    <section aria-label="Meander quest preview" className="meander-preview relative isolate grid flex-1 overflow-hidden rounded-[20px] border border-[#c7d2bf] bg-[#edf0e3] text-[#132e58]">
      {stage === "video" ? (
        <div className="flex min-h-0 flex-col items-center gap-2 bg-[#132e58] p-3">
          <button ref={(element) => { stageHeading.current = element; }} type="button" onClick={() => setStage("map")} className="min-h-11 self-start rounded-lg px-3 text-sm font-bold text-white focus-visible:outline-2">
            ← Back to demo
          </button>
          <video
            aria-label="Simulator recording showing the map, three quests, and the photo-strip reward"
            className="min-h-0 w-full flex-1 rounded-xl"
            src="/work/meander/meander-preview.mp4"
            poster="/work/meander/meander-preview-poster.webp"
            preload="none"
            controls
            playsInline
          />
        </div>
      ) : stage === "map" ? (
        <div className="meander-map relative isolate grid h-full grid-rows-[auto_1fr_auto] gap-3 p-3 sm:p-4">
          <div className="flex items-start justify-between gap-1">
            <p className="w-fit rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold shadow-sm">BSD City · Tangerang</p>
            <button type="button" onClick={() => { interacted.current = true; setStage("video"); }} className="min-h-11 shrink-0 rounded-lg bg-white/95 px-2.5 text-xs font-bold shadow-sm hover:bg-white focus-visible:outline-2">
              Watch preview
            </button>
          </div>
          <div className="grid place-items-center">
            <button ref={(element) => { stageHeading.current = element; }} type="button" onClick={openRoute} className="group/pin relative flex max-w-full flex-col items-center gap-2 rounded-xl px-2 py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4">
              <span aria-hidden="true" className="meander-map-pin grid size-14 place-items-center overflow-hidden rounded-[16px] border border-[#132e58]/15 bg-white shadow-lg">
                <Image src="/work/meander/app-icon.webp" alt="Meander logo" width={56} height={56} />
              </span>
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
        <div className="meander-quest-sheet flex min-h-0 flex-col gap-3 overflow-y-auto p-3 sm:p-4">
          <header className="flex shrink-0 items-center justify-between gap-2">
            <button type="button" onClick={() => setStage(stage === "route" ? "map" : "route")} className="min-h-11 rounded-lg px-2 text-xs font-bold hover:bg-white focus-visible:outline-2">
              ← {stage === "route" ? "Map" : "Quests"}
            </button>
            <p ref={(element) => { stageHeading.current = element; }} tabIndex={-1} className="text-center text-sm leading-tight font-bold">
              {stage === "result" ? "Apple Developer Academy" : "The Breeze BSD"}
            </p>
            <span className="shrink-0 text-xs font-bold">{completed} / {stops.length} found</span>
          </header>

          {stage === "route" ? (
            <div className="grid flex-1 grid-rows-3 gap-1.5">
              {stops.map(({name}, index) => (
                <button type="button" key={name} disabled={index > completed} onClick={() => { setSelected(index); setStage("quest"); }} className="relative flex min-h-11 items-end overflow-hidden rounded-lg bg-[#20476d] px-2.5 py-1.5 text-left text-sm font-bold text-white outline-offset-2 focus-visible:outline-2">
                  <Image src={`/work/meander/card-stop-${index + 1}.webp`} alt="" fill sizes="(min-width: 768px) 440px, 85vw" className="object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  {index > completed && <span className="absolute inset-0 bg-black/40" aria-hidden="true" />}
                  <span className="relative">{name}</span>
                  {index !== completed && <span className="relative ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-[#153a37]">{index < completed ? "Found" : "Locked"}</span>}
                </button>
              ))}
            </div>
          ) : stage === "quest" ? (
            <div className="flex flex-1 flex-col gap-2">
              <div className="relative aspect-[2.28/1] max-h-[190px] w-full shrink-0 overflow-hidden rounded-xl bg-[#20476d]">
                <Image src={`/work/meander/card-clue-${selected + 1}.webp`} alt={`Reference photo for ${stops[selected].name}`} fill sizes="(min-width: 768px) 440px, 85vw" className="object-cover" />
              </div>
              <h4 className="font-bold">{stops[selected].name}</h4>
              <p className="text-sm leading-snug">{stops[selected].clue}</p>
              <button type="button" onClick={() => {
                if (!found) setCompleted(selected + 1);
                setStage("route");
              }} className="mt-2 flex min-h-24 w-full flex-1 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#496c9f] bg-[#e7efff] px-3 py-3 text-center hover:bg-[#dbe8ff] focus-visible:outline-2 focus-visible:outline-offset-2">
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded border border-current text-base leading-none">
                  {found ? "✓" : (
                    <span className="relative size-3 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:rounded-full before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-current" />
                  )}
                </span>
                <span className="text-sm font-bold">{found ? "Back to quests" : "Use sample photo"}</span>
                <span className="text-xs text-[#39577e]">{found ? "Sample photo added" : "Demo photo upload"}</span>
              </button>
            </div>
          ) : (
            <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-2">
              <h4 className="text-center text-lg leading-snug font-bold sm:text-xl">Your photo strip</h4>
              <div className="grid place-items-center [container-type:size]">
                <div className="relative w-[min(124px,calc((100cqh-14px)/3))] rotate-[2.68deg]">
                  <Image src="/work/meander/card-photo-strip.webp" alt="Original Meander quest reward with three photos in a tall blue strip with pink and yellow decorations" width={500} height={1499} sizes="124px" className="h-auto w-full rounded-[14%/4.7%] shadow-md" />
                  <span aria-hidden="true" className="absolute -top-1 left-[38%] h-3 w-[29%] rotate-4 rounded-[2px] bg-[#f4d51f]/90" />
                </div>
              </div>
            </div>
          )}

          {stage === "route" && completed === stops.length && <button type="button" onClick={() => setStage("result")} className="min-h-11 shrink-0 rounded-lg bg-[#13356d] px-3 text-sm font-bold text-white hover:bg-[#20488d] focus-visible:outline-2 focus-visible:outline-offset-2">View result</button>}
          {stage === "result" && <button type="button" onClick={reset} className="min-h-11 shrink-0 rounded-lg bg-[#13356d] px-3 text-sm font-bold text-white hover:bg-[#20488d] focus-visible:outline-2 focus-visible:outline-offset-2">Walk again</button>}
        </div>
      )}
    </section>
  );
}
