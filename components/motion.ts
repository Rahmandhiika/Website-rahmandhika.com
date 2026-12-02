"use client";

import { useSyncExternalStore } from "react";

// Visitors can pause every looping animation (WCAG 2.2.2). The choice lives on
// <html data-motion="paused">, set before paint by the script in app/layout.tsx.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => observer.disconnect();
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset.motion === "paused", () => false);
}

export function setMotionPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try { localStorage.setItem("motion", paused ? "paused" : "on"); } catch {}
}
