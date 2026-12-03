"use client";

import type { PointerEvent, ReactNode } from "react";

// Tilts a card a few degrees toward the pointer, with a soft sheen (CSS in .tilt). The pointer is
// read on a still outer box, so a tilted edge never slips out from under the cursor and flickers.
export function Tilt({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty("--tx", (x * 2 - 1).toFixed(3));
    event.currentTarget.style.setProperty("--ty", (y * 2 - 1).toFixed(3));
    event.currentTarget.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  }
  function leave(event: PointerEvent<HTMLDivElement>) {
    for (const name of ["--tx", "--ty", "--gx", "--gy"]) event.currentTarget.style.removeProperty(name);
  }
  return <div className="h-full" onPointerMove={move} onPointerLeave={leave}><div className="tilt h-full">{children}</div></div>;
}
