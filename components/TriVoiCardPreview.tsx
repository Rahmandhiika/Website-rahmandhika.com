"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const singers = [
  { id: "dika", name: "Dika", role: "Bass", src: "/work/trivoi/char-1.webp", width: 196, height: 330, note: "♪", lyric: "Boom", freqs: [130.81, 146.83, 164.81, 130.81], wave: "triangle" as OscillatorType },
  { id: "part-2", name: "Part 2", role: "Rhythm", src: "/work/trivoi/char-2.webp", width: 170, height: 330, note: "♫", lyric: "Dum", freqs: [196.0, 220.0, 246.94, 196.0], wave: "sine" as OscillatorType },
  { id: "part-3", name: "Part 3", role: "Harmony", src: "/work/trivoi/char-3.webp", width: 185, height: 330, note: "♬", lyric: "La~", freqs: [261.63, 293.66, 329.63, 293.66], wave: "triangle" as OscillatorType },
  { id: "part-4", name: "Part 4", role: "Melody", src: "/work/trivoi/char-4.webp", width: 182, height: 330, note: "♩", lyric: "Doo!", freqs: [392.0, 440.0, 523.25, 440.0], wave: "sine" as OscillatorType },
] as const;

export function TriVoiCardPreview() {
  const [active, setActive] = useState([true, true, true, true]);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const [muted, setMuted] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);

  const activeCount = active.filter(Boolean).length;

  function playTone(freq: number, wave: OscillatorType, duration = 0.24) {
    if (muted || typeof window === "undefined") return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx.current) audioCtx.current = new Ctx();
    const ctx = audioCtx.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  useEffect(() => {
    if (!playing) return;
    const playBeat = (step: number) => {
      singers.forEach((singer, index) => {
        if (active[index]) playTone(singer.freqs[step % singer.freqs.length], singer.wave, 0.28);
      });
    };
    playBeat(beat);
    const id = window.setInterval(() => {
      setBeat((prev) => {
        const next = (prev + 1) % 4;
        playBeat(next);
        return next;
      });
    }, 380);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, active, muted]);

  function toggleSinger(index: number) {
    setActive((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      if (next[index]) playTone(singers[index].freqs[0], singers[index].wave, 0.22);
      if (next.every((v) => !v)) setPlaying(false);
      return next;
    });
  }

  return (
    <div role="group" aria-label="TriVoi interactive choir preview"
      className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-[#2a3918] bg-[#231d14]">
      <div className="relative flex min-h-[210px] flex-1 flex-col justify-between overflow-hidden bg-[#5b9a28] bg-[url('/work/trivoi/card-forest.webp')] bg-cover bg-center p-3 [image-rendering:pixelated] sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-lg border border-[#c5a147]/80 bg-[#231d14]/90 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#f5d56b] uppercase shadow-sm">
            SENCY · Choir
          </span>
          <span className="rounded-lg border border-white/20 bg-[#231d14]/85 px-2.5 py-1 text-[11px] font-bold text-[#f7eed7]">
            {activeCount}/4 active
          </span>
        </div>

        <div className="my-auto grid grid-cols-4 items-end gap-1.5 pt-5 sm:gap-2">
          {singers.map((singer, index) => {
            const on = active[index];
            const singingNow = playing && on && beat % 2 === index % 2;
            return (
              <button key={singer.id} type="button" aria-pressed={on}
                aria-label={`${singer.name} (${singer.role})`}
                onClick={() => toggleSinger(index)}
                className={`group/char relative flex min-h-11 cursor-pointer flex-col items-center rounded-xl px-1 pb-1 pt-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? "opacity-100" : "opacity-55 hover:opacity-80"}`}>
                {playing && on && (
                  <span aria-hidden="true"
                    className={`trivoi-note pointer-events-none absolute top-0 rounded-full bg-[#f5d56b] px-1.5 py-0.5 text-[10px] font-black text-[#231d14] shadow-sm ${singingNow ? "scale-110" : "opacity-85"}`}>
                    {singer.note} {singer.lyric}
                  </span>
                )}
                <div className={`relative w-full max-w-[78px] ${playing && on ? (singingNow ? "trivoi-sing" : "trivoi-bob") : on ? "trivoi-sway" : ""}`}
                  style={{ animationDelay: `${index * -0.35}s` }}>
                  <Image src={singer.src} alt={singer.name} width={singer.width} height={singer.height}
                    sizes="(min-width: 768px) 90px, 20vw"
                    className={`h-auto w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.35)] ${on ? "" : "grayscale-[40%]"}`} />
                </div>
                <span className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold leading-none shadow-sm ${on
                  ? "bg-[#f5d56b] text-[#231d14]"
                  : "bg-[#231d14]/85 text-[#f7eed7]"}`}>
                  {singer.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#c5a147]/40 bg-[#231d14] px-3 py-2.5 text-[#f7eed7]">
        <p aria-live="polite" className="min-w-0 flex-1 text-xs font-bold leading-snug sm:text-sm">
          {playing
            ? `${activeCount} ${activeCount === 1 ? "part" : "parts"} singing together!`
            : activeCount === 0
              ? "Tap a character to join the choir."
              : "Tap characters to toggle, then play."}
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" aria-pressed={muted} aria-label={muted ? "Unmute choir" : "Mute choir"}
            onClick={() => setMuted((m) => !m)}
            className="min-h-11 cursor-pointer rounded-lg border border-[#c5a147]/50 bg-[#32291c] px-2.5 text-xs font-bold text-[#f7eed7] transition hover:bg-[#413524] focus-visible:outline-2 focus-visible:outline-white">
            {muted ? "Muted" : "Sound"}
          </button>
          <button type="button" disabled={activeCount === 0 && !playing}
            onClick={() => setPlaying((p) => !p)}
            className="min-h-11 cursor-pointer rounded-lg bg-[#f5d56b] px-3 text-xs font-extrabold text-[#231d14] transition hover:bg-[#ffe48a] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-white">
            {playing ? "Stop" : "Play choir"}
          </button>
        </div>
      </div>
    </div>
  );
}
