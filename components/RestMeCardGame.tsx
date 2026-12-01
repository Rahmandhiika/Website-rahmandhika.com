"use client";

import { useRef, useState, type PointerEvent } from "react";

export function RestMeCardGame() {
  const monster = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const [result, setResult] = useState<"ready" | "missed" | "served">("ready");
  const served = result === "served";

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    if (served) return;
    start.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || !start.current) return;
    const x = event.clientX - start.current.x;
    const y = event.clientY - start.current.y;
    if (!dragged.current && Math.hypot(x, y) < 6) return;
    dragged.current = true;
    setOffset({ x, y });
  }

  function resetDrag() {
    start.current = null;
    setOffset(null);
  }

  function drop(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || !start.current) return;
    const target = monster.current?.getBoundingClientRect();
    if (dragged.current && target) {
      const hit = event.clientX >= target.left && event.clientX <= target.right
        && event.clientY >= target.top && event.clientY <= target.bottom;
      setResult(hit ? "served" : "missed");
    }
    resetDrag();
  }

  return (
    <div role="group" aria-label="RestMe playable preview"
      className="relative isolate aspect-[4/3] shrink-0 overflow-hidden rounded-[20px] border border-ink/20 bg-[#683b2c] bg-[url('/work/restme/card-kitchen.webp')] bg-cover bg-center">
      <div ref={monster} aria-hidden="true"
        className="absolute left-[28%] top-[19%] h-[31%] w-[25%] rounded-full bg-[url('/work/restme/card-monster.webp')] bg-contain bg-center bg-no-repeat"
        style={{ imageRendering: "pixelated" }} />
      {served && <span aria-hidden="true" className="absolute left-[46%] top-[13%] rounded-lg bg-white px-2 py-1 font-bold text-[#87350c]">♥</span>}
      <button type="button"
        onPointerDown={grab} onPointerMove={move} onPointerUp={drop} onPointerCancel={resetDrag} onLostPointerCapture={resetDrag}
        onClick={(event) => {
          if (event.detail > 0 && dragged.current) return;
          setResult(served ? "ready" : "served");
        }}
        aria-label={served ? "Play again" : "Serve burger"}
        className={`absolute z-10 touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${served
          ? "bottom-[25%] right-[10%] min-h-11 rounded-full bg-yellow px-4 text-sm font-bold text-ink"
          : "bottom-[22%] right-[12%] aspect-square w-[25%] max-w-28 cursor-grab rounded-xl bg-[url('/work/restme/card-burger.webp')] bg-contain bg-center bg-no-repeat active:cursor-grabbing"}`}
        style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)`, imageRendering: "pixelated" } : { imageRendering: "pixelated" }}>
        {served && "Play again"}
      </button>
      <p aria-live="polite" className="absolute inset-x-0 bottom-0 bg-[#20150f] px-3 py-2.5 text-center text-sm font-bold text-white">
        {served ? "Burger served!" : result === "missed" ? "Drop the burger on the monster to serve it." : "Drag the burger to the monster, or tap to serve."}
      </p>
    </div>
  );
}
