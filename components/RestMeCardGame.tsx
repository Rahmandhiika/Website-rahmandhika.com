"use client";

import { useRef, useState, type PointerEvent } from "react";

export function RestMeCardGame() {
  const monster = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const [result, setResult] = useState<"ready" | "missed" | "served" | "replayed">("ready");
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
      className="shrink-0 overflow-hidden rounded-[20px] border border-ink/20 bg-[#20150f]">
      <div className="relative isolate aspect-[655/488] bg-[#683b2c] bg-[url('/work/restme/card-scene.webp')] bg-cover [image-rendering:pixelated]">
        <div ref={monster} data-testid="restme-monster" aria-hidden="true"
          className="absolute left-[4.8%] top-[13.5%] aspect-[192/222] w-[22%] bg-[url('/work/restme/card-monster.webp')] bg-contain bg-no-repeat" />
        <div aria-hidden="true" className={`absolute left-[16.8%] top-[6.2%] aspect-square w-[5.8%] bg-contain ${served
          ? "bg-[url('/work/restme/card-happy.webp')]"
          : "bg-[url('/work/restme/card-waiting.webp')]"}`} />
        {!served && <div aria-hidden="true" className="absolute left-[28.3%] top-[8.6%] w-[32%]">
          <div className="mx-auto mb-[2%] aspect-[14/1] w-[94%] overflow-hidden rounded-full bg-[#aeaeae]">
            <div className="restme-order-progress h-full w-[73%] origin-left bg-[#fff13b]" />
          </div>
          <div className="relative aspect-[2.64/1] bg-[url('/work/restme/card-order.webp')] bg-size-[100%_100%] bg-no-repeat">
            <div className="absolute left-[38%] top-[8%] aspect-[225/230] w-[24%] bg-[url('/work/restme/card-order-burger.webp')] bg-contain bg-no-repeat" />
          </div>
        </div>}
        <div aria-hidden="true" className="absolute left-[15.7%] top-[57%] aspect-[470/437] w-[21%] bg-[url('/work/restme/card-pan.webp')] bg-contain bg-no-repeat" />
        <button type="button"
          onPointerDown={grab} onPointerMove={move} onPointerUp={drop} onPointerCancel={resetDrag} onLostPointerCapture={resetDrag}
          onClick={(event) => {
            if (event.detail > 0 && dragged.current) return;
            setResult(served ? "replayed" : "served");
          }}
          aria-label={served ? "Play again" : "Serve burger"}
          data-dragging={offset !== null || undefined}
          className={`absolute right-[6.6%] top-[67%] z-10 min-h-11 touch-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${served
            ? "rounded-full bg-yellow px-4 text-sm font-bold text-ink"
            : "aspect-[27/20] w-[16.3%] min-w-11 cursor-grab rounded-xl active:cursor-grabbing"}`}
          style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : undefined}>
          {served ? "Play again" : <span aria-hidden="true" data-replay={result === "replayed" || undefined} className="restme-dish pointer-events-none absolute inset-0 bg-[url('/work/restme/card-dish.webp')] bg-contain bg-center bg-no-repeat" />}
        </button>
      </div>
      <p aria-live="polite" className="px-3 py-2.5 text-center text-sm font-bold text-white">
        {served ? "Burger served!" : result === "missed" ? "Drop the burger on the monster to serve it." : "Drag the burger to the monster, or tap to serve."}
      </p>
    </div>
  );
}
