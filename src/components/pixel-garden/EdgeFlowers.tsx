"use client";

import { useEffect, useRef } from "react";
import { CELL, PALETTE, PETAL_PAIRS, seeded } from "./palette";
import { bloomCenter, drawPlant, spawnPetals, stepPetals, type Petal, type Plant } from "./flower";
import { dpr, prefersReducedMotion, register, wake } from "./engine";

/**
 * A small bed of pixel flowers growing out of a section's top rule. They sit open; hovering (or
 * tapping) makes them sway and shed a few petals. Reduced motion: drawn once, nothing moves.
 */
export function EdgeFlowers({ seed, side }: { seed: number; side: "left" | "right" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const random = seeded(seed * 7919 + 13);
    const petals: Petal[] = [];
    let plants: Plant[] = [];
    let width = 0, height = 0, scale = 1;
    let active = false, shown = true, tapUntil = 0;

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(40, Math.round(rect.width));
      height = Math.max(32, Math.round(rect.height));
      scale = dpr();
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const room = Math.floor((height - 6 * CELL) / CELL);
      const count = width >= 140 ? 3 : 2;
      plants = Array.from({ length: count }, (_, i) => {
        const [petalA, petalB] = PETAL_PAIRS[(seed + i) % PETAL_PAIRS.length];
        return {
          x: Math.round((14 + ((i + 0.3 + random() * 0.4) / count) * (width - 28)) / CELL) * CELL,
          h: Math.max(4, Math.min(room, 5 + Math.floor(random() * 9))),
          petalA, petalB,
          center: i % 2 === 0 ? PALETTE.dark : PALETTE.orange,
          phase: random() * 6,
          bloom: 1,
          sway: 0,
        };
      });
      paint(performance.now(), 0);
    };

    const paint = (now: number, dt: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const hot = active || now < tapUntil;
      let more = hot || petals.length > 0;
      for (const plant of plants) {
        if (dt > 0) plant.sway += ((hot ? 1.6 : 0) - plant.sway) * Math.min(1, dt * 4);
        if (plant.sway > 0.03) more = true;
        drawPlant(ctx, plant, height - CELL, scale, now);
      }
      stepPetals(ctx, petals, dt, scale);
      return more;
    };

    const burst = () => {
      const now = performance.now();
      for (const plant of plants) {
        const c = bloomCenter(plant, height - CELL, now);
        spawnPetals(petals, c.x, c.y, [plant.petalA, plant.petalB, PALETTE.light], 3, random);
      }
    };

    layout();
    let unregister = () => {};
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => { shown = entry.isIntersecting; if (shown) wake(); });
    observer?.observe(canvas);
    const resizer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(layout);
    resizer?.observe(canvas);

    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") { tapUntil = performance.now() + 1600; burst(); wake(); return; }
      if (!active) { active = true; burst(); }
      wake();
    };
    const leave = () => { active = false; wake(); };
    if (!reduced) {
      unregister = register({ draw: paint, visible: () => shown });
      canvas.addEventListener("pointerenter", enter);
      canvas.addEventListener("pointerdown", enter);
      canvas.addEventListener("pointerleave", leave);
    }
    return () => {
      unregister();
      observer?.disconnect();
      resizer?.disconnect();
      canvas.removeEventListener("pointerenter", enter);
      canvas.removeEventListener("pointerdown", enter);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [seed]);

  return <canvas ref={ref} className={`edge-flowers edge-${side}`} aria-hidden="true" />;
}
