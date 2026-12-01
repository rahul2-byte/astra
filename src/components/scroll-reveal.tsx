"use client";

import { useEffect } from "react";

/** Sections below the fold fade and rise once as they enter. Content stays visible without script. */
export function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [...document.querySelectorAll<HTMLElement>(".reveal")].filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    for (const el of targets) { el.classList.add("pending"); observer.observe(el); }
    return () => { observer.disconnect(); for (const el of targets) el.classList.remove("pending", "in"); };
  }, []);

  return null;
}
