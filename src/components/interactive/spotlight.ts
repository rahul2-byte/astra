import type { PointerEvent } from "react";

/**
 * Writes the pointer position into --mx / --my on the element (no React state, no re-render).
 * CSS in interactive.module.css (.spotlight) paints the glow and the brighter border from them.
 */
export function spotlightMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
