"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Two real phones from one ride: the road captain's and Dika's. Every screen is an app screenshot;
// on Dika's phone the offline cards and, on both, "Back online" are crops of the app's own alert screens.
type Moment = "ride" | "off" | "offline";

const moments: { id: Moment; label: string; says: string }[] = [
  { id: "ride", label: "Riding", says: "Both phones show the shared route and the whole group." },
  { id: "off", label: "Off route", says: "Dika leaves the route: Dika sees You’re off route, the road captain sees Dika is off route." },
  { id: "offline", label: "No signal", says: "The internet drops: both phones say Switch offline mode and Move closer to the rider ahead." },
];

const screens = {
  rc: {
    ride: { src: "/work/stride/demo-rc-ride.webp", w: 302, h: 653, alt: "Road captain’s navigation: turn instruction, the road captain on the route, ETA below." },
    off: { src: "/work/stride/off-route.webp", w: 402, h: 874, alt: "Road captain’s map with the alert Dika is off route." },
    offline: { src: "/work/stride/offline-prompt.webp", w: 302, h: 656, alt: "Road captain’s map with Move closer to the rider ahead and Switch offline mode." },
  },
  dika: {
    ride: { src: "/work/stride/navigation-light.webp", w: 402, h: 874, alt: "Dika’s navigation with the whole group on the route." },
    off: { src: "/work/stride/demo-dika-off-route.webp", w: 402, h: 874, alt: "Dika’s map: Dika has left the route, with the alert You’re off route." },
    offline: { src: "/work/stride/navigation-light.webp", w: 402, h: 874, alt: "Dika’s navigation with Move closer to the rider ahead and Switch offline mode." },
  },
} as const;

function Phone({ who, label, moment, backOnline }: { who: "rc" | "dika"; label: string; moment: Moment; backOnline: boolean }) {
  const shot = screens[who][moment];
  return (
    <div className="stride-demo-phone" data-phone={who}>
      <span className="stride-demo-label">{label}</span>
      <div className="stride-hero-phone stride-demo-frame">
        <div className="relative overflow-hidden rounded-[3.6cqw]">
          <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 640px) 160px, 36vw"
            className="stride-demo-screen" />
          <span aria-hidden="true" className="stride-hero-island" />
          {moment === "offline" && who === "dika" && <span aria-hidden="true" className="stride-demo-offline stride-demo-card" />}
          {backOnline && <span aria-hidden="true" className="stride-demo-back stride-demo-card" />}
        </div>
      </div>
    </div>
  );
}

export function StrideCardDemo() {
  const [moment, setMoment] = useState<Moment>("ride");
  const [backOnline, setBackOnline] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const choose = (next: Moment) => {
    window.clearTimeout(timer.current);
    // Leaving "No signal" for the plain ride is when the app says "Back online".
    const back = moment === "offline" && next === "ride";
    setBackOnline(back);
    if (back) timer.current = window.setTimeout(() => setBackOnline(false), 2600);
    setMoment(next);
  };

  const current = moments.find((m) => m.id === moment)!;

  return (
    <div role="group" aria-label="Stride playable preview" className="flex flex-1 flex-col justify-center overflow-hidden rounded-[20px] border border-ink/20 bg-[#0e254e]">
      <div className="stride-demo-stage">
        <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="none" className="stride-hero-route">
          <path d="M-20 262 C70 250 110 196 196 214 S318 150 420 70" />
          <path d="M-20 262 C70 250 110 196 196 214 S318 150 420 70" />
        </svg>
        <Phone who="rc" label="Road captain" moment={moment} backOnline={backOnline} />
        <Phone who="dika" label="Dika, rider" moment={moment} backOnline={backOnline} />
      </div>
      <div className="px-3 pt-3">
        <p className="mb-2 text-center text-xs font-bold text-[#dcecff]">Pick a moment on the ride</p>
        <div className="grid grid-cols-3 gap-2">
          {moments.map((m) => (
            <button key={m.id} type="button" aria-pressed={moment === m.id} onClick={() => choose(m.id)}
              className={`min-h-11 cursor-pointer rounded-full px-2 text-sm font-bold shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${moment === m.id ? "bg-[#2563eb] text-white" : "bg-white text-[#0e254e] hover:bg-[#dcecff]"}`}>
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="text-balance px-3 pb-3 pt-2 text-center text-xs text-white">{backOnline ? "The internet is back. Both phones say Back online." : current.says}</p>
    </div>
  );
}
