"use client";

import { useEffect } from "react";

// Shares the pointer position as --px / --py (-1 to 1 from the viewport centre) for the
// background and hero depth. Motion only follows the user, so nothing moves on its own.
export function PointerAmbient() {
  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    const root = document.documentElement;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--px", ((event.clientX / innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty("--py", ((event.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", move); };
  }, []);
  return null;
}
