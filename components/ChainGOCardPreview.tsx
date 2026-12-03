"use client";

import Image from "next/image";
import { useState } from "react";

// One crate's alert, followed from the sensor to the truck assistant and back to HQ.
// Photos are the real prototype units; the Mac and iPhone panels are simplified from the team's Figma screens.
const stages = [
  { label: "Crate sensor", heading: "A sensor reads the crate", caption: "The unit in the cargo area measures 17.3 °C. The target is 10–13 °C." },
  { label: "Cab unit", heading: "The cab unit sends it on", caption: "The unit in the front cab adds the truck’s location and sends the reading to Chain-Go." },
  { label: "Admin’s Mac", heading: "The admin sees which crate", caption: "The Mac flags crate KRT-B03 on truck TRK-04 as too warm." },
  { label: "Crew’s iPhone", heading: "The truck assistant checks it", caption: "The alert says what to check. Try marking it as checked." },
] as const;

const truck = "TRK-04";
const crate = "KRT-B03";
const reading = "17.3 °C";
const instruction = "Check the cooler lid and close it securely if it’s open.";

function MacPanel({ handled }: { handled: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#cfcfc1] bg-[#f8f5ee] shadow-lg">
      <div className="flex items-center gap-2 border-b border-[#e3e1d6] px-2.5 py-2">
        <span aria-hidden="true" className="flex gap-1"><span className="size-2 rounded-full bg-[#ff5f57]" /><span className="size-2 rounded-full bg-[#febc2e]" /><span className="size-2 rounded-full bg-[#28c840]" /></span>
        <p className="ml-1 text-[11px] font-bold">Chain-Go · Mac</p>
      </div>
      <div className="space-y-2 p-2.5">
        <div className="relative isolate overflow-hidden rounded-lg bg-[#075039] px-3 py-2 text-white">
          <span aria-hidden="true" className="absolute -right-6 -top-8 -z-10 size-28 rounded-full bg-[#74bc89]/20" />
          <p className="text-[10px] font-bold tracking-wide">{truck} · In transit</p>
          <p className="text-lg leading-tight font-extrabold">{handled ? "All crates checked" : "1 crate needs a check"}</p>
          <span className="mt-2 inline-block rounded-full bg-[#ffae73] px-2 py-0.5 text-[10px] font-bold text-[#50260d]">{handled ? "Check recorded" : "Temperature alert"}</span>
        </div>
        <div className="rounded-lg bg-white p-2">
          <p className="mb-1 text-[11px] font-bold">Crate readings</p>
          <div className={`rounded-md border-l-[3px] px-2 py-1.5 ${handled ? "border-[#4f9468] bg-[#e9f3e8]" : "border-[#df6e59] bg-[#fce5df]"}`}>
            <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs font-bold">
              <span>{crate}</span>
              <span className={handled ? "text-[#1c563c]" : "text-[#9c381f]"}>{handled ? "Checked by crew" : "Needs attention"}</span>
            </div>
            <p className="mt-0.5 text-xs leading-snug">{handled ? "The truck assistant marked this alert as checked." : `${reading} · Target 10–13 °C`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChainGOCardPreview() {
  const [step, setStep] = useState(0);
  const [handled, setHandled] = useState(false);
  const stage = stages[step];
  const last = step === stages.length - 1;

  function select(next: number) {
    setHandled(false);
    setStep(next);
  }

  function advance() {
    if (handled) select(0);
    else if (last) { setHandled(true); setStep(2); }
    else select(step + 1);
  }

  return (
    <section aria-label="Chain-Go shipment simulation" className="chaingo-preview overflow-hidden rounded-[20px] border border-[#d7dfd1] bg-[#f3f5ee] text-[#173229]">
      <header className="flex min-h-[59px] items-center justify-between gap-2 border-b border-[#d7dfd1] px-3 py-1.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Image src="/work/chaingo/app-icon.webp" alt="Chain-Go logo" width={32} height={32} className="size-8 shrink-0 rounded-lg bg-white" />
          <div className="min-w-0">
            <p className="text-[11px] leading-tight text-[#39594a]">Follow one crate’s alert</p>
            <p className="text-xs font-bold tracking-wide">{truck} <span className="mx-1 text-[#587767]" aria-hidden="true">/</span> {crate}</p>
          </div>
        </div>
        <p className="shrink-0 rounded-full bg-[#e0eadb] px-2.5 py-1 text-xs font-bold">{handled ? "Done" : `Step ${step + 1} of ${stages.length}`}</p>
      </header>

      <div className="chaingo-preview-stage relative isolate grid h-[306px] place-items-center overflow-auto px-3 py-4 sm:px-4" data-stage={handled ? "handled" : stage.label}>
        <div key={handled ? "handled" : step} className="chaingo-preview-scene w-full max-w-[400px]">
          {step <= 1 ? (
            <figure className="relative mx-auto max-w-[350px] overflow-hidden rounded-xl border border-white/35 bg-[#213e33] shadow-lg">
              <Image src={step === 0 ? "/work/chaingo/iot-cargo.webp" : "/work/chaingo/iot-cab.webp"}
                alt={step === 0 ? "The prototype crate sensor unit built for the truck’s cargo area" : "The prototype cab unit with its GPS antenna"}
                width={480} height={360} sizes="(min-width: 768px) 400px, 85vw" className="h-[254px] w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[#173229]/95 px-3 py-2 text-xs font-bold text-white">
                <span>{step === 0 ? "Crate sensor" : "Cab unit"}</span>
                <span className="flex items-center gap-2"><span aria-hidden="true" className="chaingo-signal size-2 rounded-full bg-[#cbe987]" />{step === 0 ? reading : "Sending reading"}</span>
              </figcaption>
            </figure>
          ) : step === 3 && !handled ? (
            <div className="mx-auto max-w-[255px] rounded-[24px] border-[4px] border-[#192d25] bg-[#e8f1ed] p-2.5 shadow-lg">
              <div aria-hidden="true" className="mx-auto mb-2 h-1.5 w-11 rounded-full bg-[#192d25]" />
              <p className="text-[10px] font-bold tracking-wider text-[#176743]">MONITORING · {truck}</p>
              <p className="text-base leading-tight font-extrabold">Chain-Go</p>
              <div className="mt-2 rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-bold shadow-sm">Shipment in transit</div>
              <p className="mt-2 rounded-lg bg-[#fadddc] px-2.5 py-1.5 text-[11px] font-bold text-[#882c2b]">Action required</p>
              <div className="mt-1.5 rounded-xl bg-white px-2.5 py-2 shadow-sm">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="rounded-full bg-[#fce9e8] px-2 py-0.5 text-[#9c302d]">Temperature alert</span>
                  <span>{crate}</span>
                </div>
                <p className="mt-1 text-sm"><strong className="mr-2 text-xl leading-none text-[#b02e2b]">{reading}</strong><span className="whitespace-nowrap text-[11px]">Target 10–13 °C</span></p>
                <p className="mt-1 text-xs leading-snug">{instruction}</p>
              </div>
            </div>
          ) : (
            <MacPanel handled={handled} />
          )}
        </div>
      </div>

      <div className="border-t border-[#d7dfd1] px-3 pb-3 pt-2 sm:px-4">
        <ol aria-label="Shipment preview steps" className="grid grid-cols-4 gap-1">
          {stages.map(({ label }, index) => (
            <li key={label} className="min-w-0">
              <button type="button" aria-current={!handled && index === step ? "step" : undefined} onClick={() => select(index)}
                className={`min-h-11 w-full cursor-pointer rounded-md border-t-[3px] px-0.5 text-[11px] font-bold leading-tight focus-visible:outline-2 ${!handled && index === step ? "border-[#23694b] bg-[#d5e6d3] text-[#123526]" : index < step || handled ? "border-[#7fa98c] text-[#39594a] hover:bg-[#e6ede0]" : "border-[#c9d4c6] text-[#587767] hover:bg-[#e6ede0]"}`}>
                <span aria-hidden="true" className="mr-0.5 opacity-60">{index + 1}</span> {label}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-2 min-h-[88px] sm:min-h-[70px]" aria-live="polite">
          <p className="text-base font-bold leading-tight">{handled ? "Alert checked" : stage.heading}</p>
          <p className="mt-1 text-sm leading-snug text-[#39594a]">{handled ? "Back on the Mac, HQ sees that the crew checked KRT-B03." : stage.caption}</p>
        </div>
        <button type="button" onClick={advance}
          className="min-h-11 w-full cursor-pointer rounded-lg bg-[#173e31] px-3 text-sm font-bold text-white hover:bg-[#245a42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173e31]">
          {handled ? "Replay" : last ? "Mark as checked" : "Next step"}
        </button>
      </div>
    </section>
  );
}
