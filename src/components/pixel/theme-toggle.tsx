"use client";

import { useEffect, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import { THEME_COLORS, THEME_KEY, type Theme } from "@/lib/theme";
import { PixelSprite } from "./pixel-sprite";
import styles from "./pixel.module.css";

const listeners = new Set<() => void>();
const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the choice still holds for this visit.
  }
  listeners.forEach((listener) => listener());
}

/** A staircase that sweeps from the right edge to the left as `t` goes from 0 to 1. */
function staircase(t: number) {
  const steps = 14;
  const reach = 40;
  const lead = 100 - t * (100 + reach);
  const points = ["100% 0%"];
  for (let i = 0; i < steps; i += 1) {
    const x = (lead + (i / (steps - 1)) * reach).toFixed(2);
    points.push(`${x}% ${((i / steps) * 100).toFixed(2)}%`, `${x}% ${(((i + 1) / steps) * 100).toFixed(2)}%`);
  }
  return `polygon(${points.join(",")},100% 100%)`;
}

/** Light paper / black paper. The new sheet is pulled across in pixel steps where view transitions exist. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  // The browser bar follows the paper, also when a stored dark theme is restored on load.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  function toggle() {
    if (!document.startViewTransition || prefersReducedMotion()) return apply(next);
    const transition = document.startViewTransition(() => apply(next));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [staircase(0), staircase(1)] },
          { duration: 620, easing: "steps(18, end)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {
        // Skipped (for example a second click mid-way): the theme itself is already applied.
      });
  }

  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <PixelSprite art="moon" scale={2} className={styles.moon} />
      <PixelSprite art="sun" scale={2} className={styles.sunIcon} />
    </button>
  );
}
