"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useMotionPaused } from "./motion";

const frames = [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }];

// Fades .reveal blocks in once they scroll into view. Only blocks below the fold at load are
// held back, each plays once, and nothing is left half-faded. Web Animations instead of a class
// so React's hydration never sees changed attributes.
export function Reveal() {
  const pathname = usePathname();
  const paused = useMotionPaused();
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Map<Element, Animation>();
    const playing = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const animation = waiting.get(entry.target);
        if (!animation) continue;
        playing.add(animation);
        animation.onfinish = () => { playing.delete(animation); };
        animation.play();
        waiting.delete(entry.target);
        observer.unobserve(entry.target);
      }
    });
    for (const element of document.querySelectorAll(".reveal")) {
      if (element.getBoundingClientRect().top < innerHeight) continue;
      const animation = element.animate(frames, { duration: 280, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
      animation.pause();
      waiting.set(element, animation);
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const animation of waiting.values()) animation.cancel();
      for (const animation of playing) animation.cancel();
    };
  }, [pathname, paused]);
  return null;
}
