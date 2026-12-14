"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * Plays a one-shot reveal the first time the element is in view, and again on `replay()`.
 * `run` is 0 until the first play, so the server render and no-JS view show the final state.
 * Under reduced motion `run` never leaves 0.
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRun((n) => (n === 0 ? 1 : n));
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replay = useCallback(() => {
    if (!prefersReducedMotion()) setRun((n) => n + 1);
  }, []);

  return { ref, run, replay };
}
