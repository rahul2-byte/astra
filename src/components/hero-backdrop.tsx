"use client";

import { useEffect, useRef } from "react";
import { BLOOMS } from "@/components/pixel-garden/flower";
import { PALETTE, PETAL_PAIRS } from "@/components/pixel-garden/palette";
import { pointer, prefersReducedMotion, register, wake } from "@/components/pixel-garden/engine";

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
];

const hex = (value: string) => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
const GREEN = hex(PALETTE.green), PINK = hex(PALETTE.pink), ORANGE = hex(PALETTE.orange), LIGHT = hex(PALETTE.light), DARK = hex(PALETTE.dark);
const SPARKS = [GREEN, PINK, ORANGE];

const hash = (x: number, y: number) => {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

type Ripple = { x: number; y: number; t0: number };
type Bloom = { cx: number; cy: number; t0: number; pair: number };
type Trail = { x: number; y: number; life: number };

/**
 * Full-bleed ordered-dither field behind the header and hero. Chunky square cells over slowly
 * drifting noise, in dim greys with a few palette pixels. A soft light follows the pointer (or
 * wanders when idle), fast movement leaves a pixel trail, and a click or tap sends a ripple and
 * plants a small bloom. One shared loop; reduced motion gets a single static frame.
 */
export function HeroBackdrop() {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = box.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const start = performance.now();
    const SPARK = 2; // spark and bloom sprites are drawn SPARK cells wide
    let cell = 5, gw = 0, gh = 0, image: ImageData | null = null, visible = true;
    let quiet = new Float32Array(0);
    let lx = 0, ly = 0, hasLight = false, lastX = 0, lastY = 0;
    const ripples: Ripple[] = [], blooms: Bloom[] = [], trail: Trail[] = [];

    // Quiet zones: elements marked data-hero-safe are filled into a cell-resolution mask, blurred
    // into one smooth falloff, then used to thin the dither toward the text.
    const boxBlur = (src: Float32Array, r: number) => {
      const tmp = new Float32Array(src.length), n = 2 * r + 1;
      for (let y = 0; y < gh; y += 1) {
        let acc = 0;
        for (let x = -r; x <= r; x += 1) acc += src[y * gw + Math.min(gw - 1, Math.max(0, x))];
        for (let x = 0; x < gw; x += 1) {
          tmp[y * gw + x] = acc / n;
          acc += src[y * gw + Math.min(gw - 1, x + r + 1)] - src[y * gw + Math.max(0, x - r)];
        }
      }
      for (let x = 0; x < gw; x += 1) {
        let acc = 0;
        for (let y = -r; y <= r; y += 1) acc += tmp[Math.min(gh - 1, Math.max(0, y)) * gw + x];
        for (let y = 0; y < gh; y += 1) {
          src[y * gw + x] = acc / n;
          acc += tmp[Math.min(gh - 1, y + r + 1) * gw + x] - tmp[Math.max(0, y - r) * gw + x];
        }
      }
    };

    const buildQuiet = () => {
      const rect = container.getBoundingClientRect();
      const mask = new Float32Array(gw * gh);
      const pad = 44 / cell;
      document.querySelectorAll<HTMLElement>("[data-hero-safe]").forEach((el) => {
        let r: DOMRect;
        if (el.dataset.heroSafe === "text") { const range = document.createRange(); range.selectNodeContents(el); r = range.getBoundingClientRect(); }
        else r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const x0 = Math.max(0, Math.floor((r.left - rect.left) / cell - pad)), x1 = Math.min(gw - 1, Math.ceil((r.right - rect.left) / cell + pad));
        const y0 = Math.max(0, Math.floor((r.top - rect.top) / cell - pad)), y1 = Math.min(gh - 1, Math.ceil((r.bottom - rect.top) / cell + pad));
        for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) mask[y * gw + x] = 1;
      });
      const radius = Math.max(2, Math.round(52 / cell));
      for (let pass = 0; pass < 3; pass += 1) boxBlur(mask, radius);
      for (let i = 0; i < mask.length; i += 1) { const m = clamp01(mask[i] * 1.25); mask[i] = m * m * (3 - 2 * m); }
      quiet = mask;
    };

    const measure = () => {
      const rect = container.getBoundingClientRect();
      cell = rect.width < 640 ? 4 : 5;
      const w = Math.max(20, Math.ceil(rect.width / cell));
      const h = Math.max(20, Math.ceil(rect.height / cell));
      if (w !== gw || h !== gh) {
        gw = w; gh = h; canvas.width = w; canvas.height = h;
        canvas.style.width = `${w * cell}px`;
        canvas.style.height = `${h * cell}px`;
        image = ctx.createImageData(w, h);
      }
      buildQuiet();
    };

    const put = (data: Uint8ClampedArray, x: number, y: number, c: number[], a = 255) => {
      for (let oy = 0; oy < SPARK; oy += 1) for (let ox = 0; ox < SPARK; ox += 1) {
        const X = x * SPARK + ox, Y = y * SPARK + oy;
        if (X < 0 || Y < 0 || X >= gw || Y >= gh || quiet[Y * gw + X] > 0.2) continue;
        const i = (Y * gw + X) * 4;
        data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = a;
      }
    };

    const paint = (now: number, dt: number) => {
      if (!image) return false;
      const rect = container.getBoundingClientRect();
      const t = reduced ? 3 : (now - start) / 1000;
      const dtm = reduced ? 0 : dt;

      // Light: eases toward the pointer, otherwise wanders on its own.
      const px = (pointer.x - rect.left) / cell, py = (pointer.y - rect.top) / cell;
      const over = !reduced && pointer.inside && px >= 0 && py >= 0 && px < gw && py < gh;
      const tx = over ? px : gw * (0.5 + 0.36 * Math.sin(t * 0.23)), ty = over ? py : gh * (0.45 + 0.28 * Math.sin(t * 0.31 + 1));
      if (!hasLight) { lx = tx; ly = ty; hasLight = true; }
      lx += (tx - lx) * Math.min(1, dtm * 3.2);
      ly += (ty - ly) * Math.min(1, dtm * 3.2);
      const radius = (rect.width < 640 ? 150 : 220) / cell;
      const strength = over ? 1 : 0.55;
      const trailR = 12 / cell, ringW = 14 / cell;

      if (!reduced && over) {
        const moved = Math.hypot(px - lastX, py - lastY) * cell;
        if (moved > 8 && trail.length < 64) trail.push({ x: px, y: py, life: 0.9 });
      }
      lastX = px; lastY = py;
      for (let i = trail.length - 1; i >= 0; i -= 1) { trail[i].life -= dtm; if (trail[i].life <= 0) trail.splice(i, 1); }
      for (let i = ripples.length - 1; i >= 0; i -= 1) if ((now - ripples[i].t0) / 1000 > 1.7) ripples.splice(i, 1);

      const data = image.data;
      const bucket = Math.floor(t * 0.25);
      const k = cell / 10; // keeps the field's feature size independent of cell size
      for (let y = 0; y < gh; y += 1) {
        const warp = Math.sin(y * k * 0.05 + t * 0.2) * 1.4;
        for (let x = 0; x < gw; x += 1) {
          const i = (y * gw + x) * 4;
          const q = quiet[y * gw + x];
          let v = 0.3 + 0.2 * Math.sin(x * k * 0.045 + t * 0.3 + warp) + 0.14 * Math.sin(y * k * 0.07 - t * 0.25 + x * k * 0.02);
          v *= 1 - 0.97 * q;

          let light = 0;
          if (q < 0.8) {
            const d = Math.hypot(x - lx, y - ly);
            if (d < radius) light = Math.pow(1 - d / radius, 1.5) * strength;
            for (const p of trail) {
              const td = Math.hypot(x - p.x, y - p.y);
              if (td < trailR) light = Math.max(light, (1 - td / trailR) * p.life);
            }
            for (const r of ripples) {
              const age = (now - r.t0) / 1000;
              const ring = Math.abs(Math.hypot(x - r.x, y - r.y) - (age * 440) / cell);
              if (ring < ringW) light = Math.max(light, (1 - ring / ringW) * (1 - age / 1.7));
            }
            light *= 1 - q;
          }
          v += light * 0.6;

          if (q < 0.2 && hash((x / SPARK) | 0, ((y / SPARK) | 0) + bucket * 977) < 0.0045) {
            const c = SPARKS[Math.floor(hash(x >> 1, (y >> 1) + bucket * 31) * 3)];
            data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = 255;
            continue;
          }
          if (v > (BAYER[y & 7][x & 7] + 0.5) / 64) {
            const g = clamp01(v);
            const base = 42 + g * 46;
            const mix = clamp01(light * 1.1);
            data[i] = base + (GREEN[0] - base) * mix;
            data[i + 1] = base + (GREEN[1] - base) * mix;
            data[i + 2] = base + (GREEN[2] - base) * mix;
            data[i + 3] = 255;
          } else data[i + 3] = 0;
        }
      }

      for (let b = blooms.length - 1; b >= 0; b -= 1) {
        const bloom = blooms[b];
        const age = (now - bloom.t0) / 1000;
        if (age > 3.2) { blooms.splice(b, 1); continue; }
        const grow = clamp01(age / 0.7);
        const stage = grow < 0.25 ? 0 : grow < 0.5 ? 1 : grow < 0.8 ? 2 : 3;
        const bitmap = BLOOMS[stage];
        const [pa, pb] = PETAL_PAIRS[bloom.pair % PETAL_PAIRS.length];
        const petalA = hex(pa), petalB = hex(pb);
        const stem = Math.round(4 + grow * 3);
        for (let s = 0; s < stem; s += 1) put(data, bloom.cx, bloom.cy + s, GREEN);
        put(data, bloom.cx - 1, bloom.cy + 2, LIGHT);
        put(data, bloom.cx + 1, bloom.cy + 4, LIGHT);
        const rows = bitmap.length, cols = bitmap[0].length;
        const fade = age > 2.6 ? 1 - (age - 2.6) / 0.6 : 1;
        for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
          const ch = bitmap[r][c];
          if (ch === ".") continue;
          const colour = ch === "L" ? LIGHT : ch === "C" ? (bloom.pair % 2 ? DARK : ORANGE) : (r + c) % 2 ? petalB : petalA;
          put(data, bloom.cx - Math.floor(cols / 2) + c, bloom.cy - Math.floor(rows / 2) + r, colour, Math.round(255 * fade));
        }
      }

      ctx.putImageData(image, 0, 0);
      return !reduced;
    };

    const onDown = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / cell, y = (event.clientY - rect.top) / cell;
      if (x < 0 || y < 0 || x >= gw || y >= gh) return;
      const now = performance.now();
      ripples.push({ x, y, t0: now });
      blooms.push({ cx: Math.round(x / SPARK), cy: Math.round(y / SPARK), t0: now, pair: Math.floor(now) % 4 });
      if (ripples.length > 6) ripples.shift();
      if (blooms.length > 5) blooms.shift();
      wake();
    };

    const refresh = () => { measure(); paint(performance.now(), 0); };
    measure();
    paint(performance.now(), 0);
    const resizer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh);
    resizer?.observe(container);
    document.querySelectorAll("[data-hero-safe]").forEach((el) => resizer?.observe(el));
    document.fonts?.ready.then(refresh);
    const settle = window.setTimeout(refresh, 1200); // after the headline's entrance animation
    const watcher = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
    watcher?.observe(container);

    let unregister = () => {};
    if (!reduced) {
      unregister = register({ draw: paint, visible: () => visible });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }
    return () => {
      unregister();
      window.clearTimeout(settle);
      window.removeEventListener("pointerdown", onDown);
      resizer?.disconnect();
      watcher?.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="hero-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-field" />
    </div>
  );
}
