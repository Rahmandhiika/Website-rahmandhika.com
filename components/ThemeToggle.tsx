"use client";

import { useSyncExternalStore } from "react";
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

  function toggle() {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition
      || document.documentElement.dataset.motion === "paused"
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { opacity: [0, 1] },
        { duration: 200, easing: "ease-out", pseudoElement: "::view-transition-new(root)" },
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
