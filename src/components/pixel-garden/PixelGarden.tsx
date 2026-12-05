"use client";

import { useEffect, useRef } from "react";
import { CELL, PALETTE, PETAL_PAIRS, seeded } from "./palette";
import { bloomCenter, drawPlant, spawnPetals, stepPetals, type Petal, type Plant } from "./flower";
import { canHover, dpr, pointer, prefersReducedMotion, register, wake } from "./engine";

type Tap = { x: number; y: number; t0: number; scattered: boolean };

const REACH = 150;
const IDLE_BLOOM = 0.55;

/**
 * Pixel plants rooted in the side gutters, plus tap blooms on touch screens. Flowers open and sway
 * as the pointer nears and shed petals as it passes. With no hover they sit fully open, and under
 * reduced motion they are drawn once and stay still. Nothing is drawn behind the content column.
 */
export function PixelGarden() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const hover = canHover();
    const random = seeded(4242);
    const petals: Petal[] = [];
    const taps: Tap[] = [];
    let plants: Plant[] = [];
    let width = 0, height = 0, scale = 1;

    const layout = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      scale = dpr();
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const gutter = (width - Math.min(1120, width - 2 * (width >= 720 ? 32 : 16))) / 2;
      plants = [];
      if (gutter >= 80) {
        const perSide = gutter >= 220 ? 3 : 2;
        for (const side of [0, 1]) {
          for (let i = 0; i < perSide; i += 1) {
            const span = gutter - 56;
            const offset = 20 + ((i + random() * 0.6) / perSide) * span;
            const [petalA, petalB] = PETAL_PAIRS[(i + side * 2) % PETAL_PAIRS.length];
            plants.push({
              x: Math.round((side === 0 ? offset : width - offset) / CELL) * CELL,
              h: 12 + Math.floor(random() * 26),
              petalA, petalB,
              center: i % 2 === 0 ? PALETTE.dark : PALETTE.orange,
              phase: random() * 6,
              bloom: reduced || !hover ? 1 : IDLE_BLOOM,
              sway: 0,
            });
          }
        }
      }
      paint(performance.now(), 0);
    };

    const paint = (now: number, dt: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let more = false;
      // The hero field owns the first screen; the gutter garden takes over once it scrolls away.
      const heroOwns = !!document.querySelector(".hero-backdrop") && window.scrollY < window.innerHeight * 0.7;
      for (const plant of heroOwns ? [] : plants) {
        const top = bloomCenter(plant, height, now);
        const dist = Math.hypot(pointer.x - top.x, pointer.y - top.y);
        const near = !reduced && hover && pointer.inside && dist < REACH;
        const bloomTarget = near ? 1 : reduced || !hover ? 1 : IDLE_BLOOM;
        const swayTarget = near ? 0.6 + 1.6 * (1 - dist / REACH) : 0;
        if (dt > 0) {
          plant.bloom += (bloomTarget - plant.bloom) * Math.min(1, dt * 5);
          plant.sway += (swayTarget - plant.sway) * Math.min(1, dt * 4);
          if (near && Math.hypot(pointer.vx, pointer.vy) > 6 && plant.bloom > 0.5 && random() < 0.3) {
            spawnPetals(petals, top.x, top.y, [plant.petalA, plant.petalB, PALETTE.light], 2, random);
          }
        }
        if (Math.abs(bloomTarget - plant.bloom) > 0.01 || plant.sway > 0.02 || swayTarget > 0) more = true;
        drawPlant(ctx, plant, height, scale, now);
      }

      for (let i = taps.length - 1; i >= 0; i -= 1) {
        const tap = taps[i];
        const age = (now - tap.t0) / 1000;
        if (age > 2.4) { taps.splice(i, 1); continue; }
        if (age > 1.6 && !tap.scattered) {
          tap.scattered = true;
          spawnPetals(petals, tap.x, tap.y, [PALETTE.pink, PALETTE.orange, PALETTE.light], 8, random);
        }
        if (age <= 1.6) {
          const [petalA, petalB] = PETAL_PAIRS[Math.floor(tap.t0) % PETAL_PAIRS.length];
          drawPlant(ctx, { x: Math.round(tap.x / CELL) * CELL, h: 5, petalA, petalB, center: PALETTE.dark, phase: 0, bloom: Math.min(1, age / 0.7), sway: 0 }, Math.round((tap.y + 5 * CELL) / CELL) * CELL, scale, now);
        }
        more = true;
      }
      if (stepPetals(ctx, petals, dt, scale)) more = true;
      return more;
    };

    layout();
    let unregister = () => {};
    let onTap: ((event: PointerEvent) => void) | undefined;
    if (!reduced) {
      unregister = register({ draw: paint, visible: () => true });
      onTap = (event) => {
        if (event.pointerType === "mouse") return;
        taps.push({ x: event.clientX, y: event.clientY, t0: performance.now(), scattered: false });
        wake();
      };
      window.addEventListener("pointerdown", onTap, { passive: true });
    }
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.removeEventListener("scroll", wake);
      unregister();
      if (onTap) window.removeEventListener("pointerdown", onTap);
      window.removeEventListener("resize", layout);
    };
  }, []);

  return <canvas ref={ref} className="pixel-garden" aria-hidden="true" />;
}
