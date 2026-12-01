"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stages = [
  { label: "Overview", heading: "A crate needs attention", caption: "The logistics admin spots KRT-B03 in the shipment overview." },
  { label: "Cargo", heading: "The sensor reads the crate", caption: "The cargo unit measures a temperature of 17.3 °C." },
  { label: "Front cab", heading: "The reading reaches the cab", caption: "The front-cab unit relays the reading to ChainGO." },
  { label: "Mac detail", heading: "The admin checks the reading", caption: "On macOS, the admin can see the crate, the reading, and its target range." },
  { label: "iPhone", heading: "The truck assistant gets an alert", caption: "The iPhone alert shows what to check. Try marking it as handled." },
] as const;

const delivery = "BIKI-04";
const crate = "KRT-B03";
const reading = "17.3 °C";
const instruction = "Check the cooler lid and close it securely if it’s open.";

export function ChainGOCardPreview() {
  const preview = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [handled, setHandled] = useState(false);
  const stage = stages[step];
  const last = step === stages.length - 1;
  const auto = playing ?? !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference?.matches ?? true);
    update();
    preference?.addEventListener("change", update);
    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.6), { threshold: 0.6 })
      : null;
    if (observer && preview.current) observer.observe(preview.current);
    else setInView(true);
    return () => {
      preference?.removeEventListener("change", update);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!inView || !auto || last || handled) return;
    const timer = window.setTimeout(() => setStep(step + 1), 3000);
    return () => window.clearTimeout(timer);
  }, [inView, auto, last, handled, step]);

  function select(next: number) {
    setPlaying(false);
    setHandled(false);
    setStep(next);
  }

  function advance() {
    if (handled) {
      setHandled(false);
      setPlaying(!reducedMotion);
    } else if (last) {
      setHandled(true);
      setStep(0);
    } else {
      select(step + 1);
    }
  }

  return (
    <section ref={preview} aria-label="ChainGO shipment simulation" className="chaingo-preview overflow-hidden rounded-[20px] border border-[#d7dfd1] bg-[#f3f5ee] text-[#173229]">
      <header className="flex items-center justify-between gap-2 border-b border-[#d7dfd1] px-3 py-1.5 sm:px-4">
        <div>
          <p className="text-[11px] leading-tight text-[#39594a]">Shipment simulation</p>
          <p className="text-xs font-bold tracking-wide">{delivery} <span className="mx-1 text-[#587767]" aria-hidden="true">/</span> {crate}</p>
        </div>
        <button type="button" className="min-h-11 rounded-lg px-2 text-xs font-bold hover:bg-[#e6ede0] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          disabled={last || handled} onClick={() => setPlaying(!auto)}>
          {handled ? "Complete" : last ? "Awaiting action" : auto ? "Pause preview" : "Play preview"}
        </button>
      </header>

      <div className="chaingo-preview-stage relative isolate grid min-h-[246px] place-items-center overflow-hidden px-3 py-4 sm:px-4" data-stage={handled ? "handled" : stage.label}>
        <div key={handled ? "handled" : step} className="chaingo-preview-scene w-full max-w-[400px]">
          {step === 1 || step === 2 ? (
            <figure className="relative mx-auto max-w-[350px] overflow-hidden rounded-xl border border-white/35 bg-[#213e33] shadow-lg">
              <Image src={step === 1 ? "/work/chaingo/iot-cargo.webp" : "/work/chaingo/iot-cab.webp"}
                alt={step === 1 ? "The original cargo sensor enclosure assembled for the rear of the truck" : "The original front-cab enclosure with its GPS antenna"}
                width={480} height={360} sizes="(min-width: 768px) 400px, 85vw" className="h-[206px] w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[#173229]/95 px-3 py-2 text-xs font-bold text-white">
                <span>{step === 1 ? "Cargo sensor" : "Front-cab unit"}</span>
                <span className="flex items-center gap-2"><span aria-hidden="true" className="chaingo-signal size-2 rounded-full bg-[#cbe987]" />{step === 1 ? reading : "Relaying reading"}</span>
              </figcaption>
            </figure>
          ) : step === 4 ? (
            <div className="mx-auto max-w-[248px] rounded-[22px] border-[5px] border-[#142e26] bg-[#faf7ef] p-2.5 shadow-lg">
              <div aria-hidden="true" className="mx-auto mb-2 h-2 w-12 rounded-full bg-[#142e26]" />
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#8b3d17]">{delivery} · {crate}</p>
              <p className="mb-2 text-sm font-bold">Dalam perjalanan</p>
              <div className="rounded-lg border border-[#e8b6a5] bg-white p-2.5">
                <p className="text-xs font-bold text-[#9c381f]">Temperature alert</p>
                <p className="my-0.5 text-2xl font-bold leading-tight text-[#9c381f]">{reading}</p>
                <p className="text-xs leading-snug">{instruction}</p>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-[#b6c6b6] bg-[#faf7ef] shadow-lg">
              <div className="flex items-center gap-1.5 border-b border-[#d7dfd1] px-3 py-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#d16c54]" />
                <span aria-hidden="true" className="size-2 rounded-full bg-[#d69f47]" />
                <span aria-hidden="true" className="size-2 rounded-full bg-[#62915d]" />
                <span className="ml-auto text-[11px] font-bold">ChainGO · macOS</span>
              </div>
              <div className="p-3">
                <div className="rounded-lg bg-[#164936] px-3 py-2 text-white">
                  <p className="text-[11px] font-bold tracking-wide text-[#d0e5bb]">{delivery} · In transit</p>
                  <p className="text-sm font-bold">{step === 3 ? "Shipment detail" : "Shipments overview"}</p>
                </div>
                <div className={`mt-2 rounded-lg border px-3 py-2 ${handled ? "border-[#b9d2bc] bg-[#eaf4e8]" : "border-[#e8b6a5] bg-[#ffede5]"}`}>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span>{crate}</span>
                    <span className={handled ? "text-[#1c563c]" : "text-[#9c381f]"}>{handled ? "Alert handled" : "Needs attention"}</span>
                  </div>
                  <p className="mt-1 text-sm">{handled ? "Truck assistant acknowledged the alert." : step === 3 ? `${reading} · Target 10–13 °C` : "Temperature above target"}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[#d7dfd1] px-3 pb-3 pt-2 sm:px-4">
        <ol aria-label="Shipment preview steps" className="grid grid-cols-5 gap-1">
          {stages.map(({ label }, index) => (
            <li key={label} className="min-w-0">
              <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => select(index)}
                className="min-h-11 w-full rounded-md border-t-2 border-[#b5c6b5] px-0.5 text-[11px] font-bold leading-tight hover:bg-[#e6ede0] focus-visible:outline-2 aria-current:border-[#23694b] aria-current:bg-[#e0eadb]">
                {label}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-2 min-h-[70px]" aria-live={auto && !last && !handled ? "off" : "polite"}>
          <p className="text-base font-bold leading-tight">{handled ? "Alert acknowledged" : stage.heading}</p>
          <p className="mt-1 text-sm leading-snug text-[#39594a]">{handled ? "The dashboard records the acknowledgement for KRT-B03." : stage.caption}</p>
        </div>
        <button type="button" onClick={advance}
          className="min-h-11 w-full rounded-lg bg-[#173e31] px-3 text-sm font-bold text-white hover:bg-[#245a42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173e31]">
          {handled ? "Replay shipment" : last ? "Sudah ditangani" : "Next step"}
        </button>
      </div>
    </section>
  );
}
