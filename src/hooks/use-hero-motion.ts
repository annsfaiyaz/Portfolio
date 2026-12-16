"use client";

import { useEffect, useState, type RefObject } from "react";

// Shared hero playback policy: pause when hidden, offscreen,
// explicitly disabled, or when the visitor prefers reduced motion.
export function useHeroMotion(target: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () =>
      setPlaying(
        visible &&
          !document.hidden &&
          !preference.matches &&
          document.documentElement.dataset.motion !== "off",
      );
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const rootObserver = new MutationObserver(sync);
    observer.observe(element);
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      rootObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", sync);
    };
  }, [target]);
  return playing;
}
