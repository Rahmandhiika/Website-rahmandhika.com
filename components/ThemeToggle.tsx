"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { Icon } from "./Icon";

type Theme = "light" | "dark";

// The theme lives on <html data-theme>, set before paint by the script in app/layout.tsx.
function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition
      || document.documentElement.dataset.motion === "paused"
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    // The new theme grows out of the button as a circle.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }, () => {});
  }

  return (
    <button type="button" onClick={toggle} aria-label="Dark mode" aria-pressed={theme === null ? undefined : theme === "dark"}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full transition hover:bg-ink/5 motion-safe:active:scale-90">
      <Icon name="moon" className="theme-icon-moon" />
      <Icon name="sun" className="theme-icon-sun" />
    </button>
  );
}
