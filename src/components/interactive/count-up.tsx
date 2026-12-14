"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion";

const DURATION_MS = 700;
const COUNTABLE = /^(\d[\d,]*(?:\.\d+)?)(%|\/\d[\d,]*)?$/;

type Parsed = { target: number; decimals: number; commas: boolean; suffix: string };

/** "150,000", "143/150", "99.29%", "0.281976" are countable; "45.7 s", "4+", "p95 < 1 s" are not. */
export function parseCountable(value: string): Parsed | null {
  const match = COUNTABLE.exec(value.trim());
  if (!match) return null;
  const [, num, suffix = ""] = match;
  const clean = num.replace(/,/g, "");
  const target = Number(clean);
  if (!Number.isFinite(target)) return null;
  const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
  return { target, decimals, commas: num.includes(","), suffix };
}

function format(n: number, p: Parsed) {
  const text = n.toLocaleString("en-US", {
    minimumFractionDigits: p.decimals,
    maximumFractionDigits: p.decimals,
    useGrouping: p.commas,
  });
  return `${text}${p.suffix}`;
}

/**
 * Renders `value` (the final text, also the server output) and, the first time it scrolls into
 * view, counts up to it over ~700ms. When finished the text is exactly `value`. Non-numeric
 * values and reduced motion stay static.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const parsed = parseCountable(value);
    if (!el || !parsed || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const tick = () => {
        const t = Math.min(1, (performance.now() - start) / DURATION_MS);
        if (t >= 1) {
          el.textContent = value;
          return;
        }
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(parsed.target * eased, parsed);
        frame = requestAnimationFrame(tick);
      };
      el.textContent = format(0, parsed);
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
