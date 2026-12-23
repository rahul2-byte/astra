"use client";

/*
 * QUIET ZONE CONTRACT: any element in the DOM carrying the attribute
 * `data-bg-quiet` (header, footer, text blocks, ...) suppresses the pattern
 * behind it. Each element's getBoundingClientRect (viewport coordinates) is
 * padded by QUIET_PAD px and rasterised into a low-resolution mask with a
 * QUIET_FEATHER px soft edge; the mask is subtracted from the canvas after
 * everything (hairlines, lens, ripple, fills) is drawn, so those areas are
 * empty. Rects are re-measured only on resize, scroll, ResizeObserver and
 * MutationObserver signals, throttled to one requestAnimationFrame.
 */

import { useEffect, useRef } from "react";
import { axialRing, buildHexCells, pixelToAxial, SQRT3, type HexCell, type Vec } from "./hex";
import { buildPenrose, RhombGrid, type Rhomb } from "./penrose";
import styles from "./bg-grid.module.css";

export type GridVariant = "hex" | "penrose";

const HEX_SIZE = 18;
const PENROSE_EDGE = 44;
const PENROSE_EDGE_PHONE = 32;
const PHONE_WIDTH = 640;
const BASE_ALPHA = 0.12;
const THICK_FILL_ALPHA = 0.025;
const THIN_FILL_ALPHA = 0.015;
const STAR_ALPHA = 0.22;
const STAR_VALENCE = 5;
const QUIET_STRENGTH = 0.85;
const LENS_RADIUS = 180;
const LENS_LERP = 0.15;
const HOT_ALPHA = 0.45;
const FILL_ALPHA = 0.1;
const FILL_CELLS = 5;
const HEX_SCALE = 0.06;
const RIPPLE_MS = 600;
const RIPPLE_RADIUS = 460;
const RIPPLE_BAND = 72;
const IDLE_AFTER_MS = 4000;
const IDLE_STRENGTH = 0.45;
const PARALLAX = 0.15;
const QUIET_PAD = 12;
const QUIET_FEATHER = 32;
const QUIET_CELL = 8;
const QUIET_SELECTOR = "[data-bg-quiet]";

type RGB = { r: number; g: number; b: number };
const WHITE: RGB = { r: 255, g: 255, b: 255 };
const GREEN: RGB = { r: 0, g: 239, b: 101 };
const PINK: RGB = { r: 255, g: 60, b: 94 };

/** Smooth 1 -> 0 falloff over [0, radius]. */
const falloff = (d: number, radius: number): number =>
  d >= radius ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * d) / radius);

const mix = (from: RGB, to: RGB, t: number): RGB => ({
  r: from.r + (to.r - from.r) * t,
  g: from.g + (to.g - from.g) * t,
  b: from.b + (to.b - from.b) * t,
});

const rgba = (c: RGB, a: number): string =>
  `rgba(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)},${a.toFixed(3)})`;

const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

/** Shared edges drawn once, so the static layer keeps a uniform hairline alpha. */
function uniqueEdges(polys: Vec[][]): [Vec, Vec][] {
  const seen = new Set<string>();
  const edges: [Vec, Vec][] = [];
  for (const poly of polys) {
    for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const ka = `${Math.round(a.x * 1e3)},${Math.round(a.y * 1e3)}`;
      const kb = `${Math.round(b.x * 1e3)},${Math.round(b.y * 1e3)}`;
      const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([a, b]);
    }
  }
  return edges;
}

/**
 * Fixed full-viewport interactive background: a hex grid or a Penrose P3
 * rhombus tiling of quiet hairlines. A pointer lens lights the cells under it,
 * clicks send a ripple, and after 4s idle (or on touch-only devices) a slow
 * Lissajous lens wanders at reduced intensity. The pattern parallaxes at
 * 0.15 x scrollY. Geometry is precomputed on resize and the static layer is
 * rendered once to an offscreen canvas; each frame blits it and draws only
 * the lens and ripple highlights. Under prefers-reduced-motion only the
 * static layer is drawn.
 */
export default function BackgroundGrid({ variant }: { variant: GridVariant }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;

    let w = 0;
    let h = 0;
    let margin = 0;
    let dpr = 1;
    let staticLayer: HTMLCanvasElement | null = null;
    let hexCells: HexCell[] = [];
    let hexIndex = new Map<string, HexCell>();
    let rhombList: Rhomb[] = [];
    let rhombs: RhombGrid | null = null;
    let raf = 0;

    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      sx: 0,
      sy: 0,
      inside: false,
      lastMove: -1e9,
      strength: 0,
      started: false,
    };
    const ripples: { x: number; y: number; t0: number }[] = [];

    // quiet zones: padded rects in viewport coordinates + a low-res alpha mask
    let quietRects: { l: number; t: number; r: number; b: number }[] = [];
    let quietKey = "";
    let maskCanvas: HTMLCanvasElement | null = null;
    let measureRaf = 0;

    const rebuildMask = () => {
      if (quietRects.length === 0 || w === 0 || h === 0) {
        maskCanvas = null;
        return;
      }
      const cols = Math.ceil(w / QUIET_CELL);
      const rows = Math.ceil(h / QUIET_CELL);
      const mask = document.createElement("canvas");
      mask.width = cols;
      mask.height = rows;
      const mctx = mask.getContext("2d");
      if (!mctx) {
        maskCanvas = null;
        return;
      }
      const alpha = new Float32Array(cols * rows);
      for (const q of quietRects) {
        const c0 = Math.max(0, Math.floor((q.l - QUIET_FEATHER) / QUIET_CELL));
        const c1 = Math.min(cols - 1, Math.ceil((q.r + QUIET_FEATHER) / QUIET_CELL));
        const r0 = Math.max(0, Math.floor((q.t - QUIET_FEATHER) / QUIET_CELL));
        const r1 = Math.min(rows - 1, Math.ceil((q.b + QUIET_FEATHER) / QUIET_CELL));
        for (let row = r0; row <= r1; row += 1) {
          const y = (row + 0.5) * QUIET_CELL;
          const dy = Math.max(q.t - y, 0, y - q.b);
          for (let col = c0; col <= c1; col += 1) {
            const x = (col + 0.5) * QUIET_CELL;
            const dx = Math.max(q.l - x, 0, x - q.r);
            const d = Math.hypot(dx, dy);
            if (d >= QUIET_FEATHER) continue;
            const u = 1 - d / QUIET_FEATHER;
            const a = u * u * (3 - 2 * u);
            const i = row * cols + col;
            if (a > alpha[i]) alpha[i] = a;
          }
        }
      }
      mctx.clearRect(0, 0, cols, rows);
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const a = alpha[row * cols + col];
          if (a <= 0.003) continue;
          mctx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`;
          mctx.fillRect(col, row, 1, 1);
        }
      }
      maskCanvas = mask;
    };

    const measureQuiet = () => {
      measureRaf = 0;
      const next: { l: number; t: number; r: number; b: number }[] = [];
      for (const el of Array.from(document.querySelectorAll(QUIET_SELECTOR))) {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        const q = {
          l: rect.left - QUIET_PAD,
          t: rect.top - QUIET_PAD,
          r: rect.right + QUIET_PAD,
          b: rect.bottom + QUIET_PAD,
        };
        if (q.r < -QUIET_FEATHER || q.b < -QUIET_FEATHER || q.l > w + QUIET_FEATHER || q.t > h + QUIET_FEATHER) continue;
        next.push(q);
      }
      const key = `${w}x${h}|` + next.map((q) => `${Math.round(q.l)},${Math.round(q.t)},${Math.round(q.r)},${Math.round(q.b)}`).join(";");
      if (key === quietKey) return;
      quietKey = key;
      quietRects = next;
      rebuildMask();
      if (reduced) drawFrame(performance.now());
    };

    const scheduleMeasure = () => {
      if (measureRaf === 0) measureRaf = requestAnimationFrame(measureQuiet);
    };

    const buildStatic = () => {
      staticLayer = document.createElement("canvas");
      staticLayer.width = Math.max(1, Math.round((w + 2 * margin) * dpr));
      staticLayer.height = Math.max(1, Math.round((h + 2 * margin) * dpr));
      const sctx = staticLayer.getContext("2d");
      if (!sctx) return;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (variant === "penrose") {
        for (const thick of [true, false]) {
          sctx.fillStyle = rgba(WHITE, thick ? THICK_FILL_ALPHA : THIN_FILL_ALPHA);
          sctx.beginPath();
          for (const rh of rhombList) {
            if (rh.thick !== thick) continue;
            sctx.moveTo(rh.p[0].x, rh.p[0].y);
            for (let i = 1; i < 4; i += 1) sctx.lineTo(rh.p[i].x, rh.p[i].y);
            sctx.closePath();
          }
          sctx.fill();
        }
      }
      sctx.lineWidth = 1;
      sctx.strokeStyle = rgba(WHITE, BASE_ALPHA);
      const polys = variant === "hex" ? hexCells.map((c) => c.corners) : rhombList.map((r) => r.p);
      sctx.beginPath();
      for (const [a, b] of uniqueEdges(polys)) {
        sctx.moveTo(a.x, a.y);
        sctx.lineTo(b.x, b.y);
      }
      sctx.stroke();
      if (variant === "penrose") {
        const count = new Map<string, { v: Vec; n: number }>();
        for (const rh of rhombList) {
          for (const v of rh.p) {
            const k = `${Math.round(v.x * 10)},${Math.round(v.y * 10)}`;
            const e = count.get(k);
            if (e) e.n += 1;
            else count.set(k, { v, n: 1 });
          }
        }
        sctx.fillStyle = rgba(WHITE, STAR_ALPHA);
        sctx.beginPath();
        for (const { v, n } of count.values()) {
          if (n < STAR_VALENCE) continue;
          sctx.moveTo(v.x + 1.5, v.y);
          sctx.arc(v.x, v.y, 1.5, 0, Math.PI * 2);
        }
        sctx.fill();
      }
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const scrollHeight = document.documentElement ? document.documentElement.scrollHeight : h;
      margin = Math.round(Math.min(Math.max(PARALLAX * scrollHeight + 80, 160), 1600));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (variant === "hex") {
        hexCells = buildHexCells(w + 2 * margin, h + 2 * margin, HEX_SIZE);
        hexIndex = new Map(hexCells.map((c) => [`${c.q},${c.r}`, c]));
        rhombList = [];
        rhombs = null;
      } else {
        hexCells = [];
        hexIndex = new Map();
        rhombList = buildPenrose({ width: w, height: h, edge: w < PHONE_WIDTH ? PENROSE_EDGE_PHONE : PENROSE_EDGE, margin });
        rhombs = new RhombGrid(rhombList);
      }
      buildStatic();
      quietKey = "";
      measureQuiet();
      drawFrame(performance.now());
    };

    const paintHex = (cell: HexCell, weight: number, strength: number, offY: number, fill: boolean) => {
      const scale = 1 + HEX_SCALE * weight;
      const cx = cell.cx - margin;
      const cy = cell.cy - margin + offY;
      ctx.beginPath();
      for (let i = 0; i < cell.corners.length; i += 1) {
        const corner = cell.corners[i];
        const px = cx + (corner.x - cell.cx) * scale;
        const py = cy + (corner.y - cell.cy) * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = rgba(GREEN, FILL_ALPHA * weight * strength);
        ctx.fill();
      }
      ctx.strokeStyle = rgba(mix(WHITE, GREEN, weight), weight * HOT_ALPHA * strength);
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const paintRhomb = (rhomb: Rhomb, weight: number, strength: number, offY: number, fill: boolean) => {
      const tint = rhomb.thick ? GREEN : PINK;
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const p = rhomb.p[i];
        const px = p.x - margin;
        const py = p.y - margin + offY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = rgba(tint, (rhomb.thick ? FILL_ALPHA : FILL_ALPHA * 0.7) * weight * strength);
        ctx.fill();
      }
      ctx.strokeStyle = rgba(mix(WHITE, tint, weight), weight * HOT_ALPHA * strength);
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawLens = (lx: number, ly: number, strength: number, offY: number) => {
      if (strength <= 0.01) return;
      const hits: { d: number; w: number; hex?: HexCell; rhomb?: Rhomb }[] = [];
      if (variant === "hex") {
        const { q, r } = pixelToAxial(lx, ly, HEX_SIZE);
        const k = Math.ceil(LENS_RADIUS / (SQRT3 * HEX_SIZE)) + 1;
        for (const off of axialRing(q, r, k)) {
          const cell = hexIndex.get(`${off.q},${off.r}`);
          if (!cell) continue;
          const d = Math.hypot(cell.cx - lx, cell.cy - ly);
          const weight = falloff(d, LENS_RADIUS);
          if (weight > 0) hits.push({ d, w: weight, hex: cell });
        }
      } else if (rhombs) {
        for (const rhomb of rhombs.query(lx, ly, LENS_RADIUS)) {
          const d = Math.hypot(rhomb.center.x - lx, rhomb.center.y - ly);
          const weight = falloff(d, LENS_RADIUS);
          if (weight > 0) hits.push({ d, w: weight, rhomb });
        }
      }
      hits.sort((a, b) => a.d - b.d);
      for (let i = 0; i < hits.length; i += 1) {
        const hit = hits[i];
        const fill = i < FILL_CELLS;
        if (hit.hex) paintHex(hit.hex, hit.w, strength, offY, fill);
        else if (hit.rhomb) paintRhomb(hit.rhomb, hit.w, strength, offY, fill);
      }
    };

    const drawRipples = (now: number, offY: number) => {
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        const age = Math.max(0, now - ripple.t0);
        if (age > RIPPLE_MS) {
          ripples.splice(i, 1);
          continue;
        }
        const k = age / RIPPLE_MS;
        const radius = easeOutCubic(k) * RIPPLE_RADIUS;
        const fade = 1 - k;
        ctx.strokeStyle = rgba(GREEN, 0.16 * fade);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        const px = ripple.x + margin;
        const py = ripple.y + margin - offY;
        const light = (d: number) => {
          const gap = Math.abs(d - radius);
          if (gap > RIPPLE_BAND) return 0;
          return (1 - gap / RIPPLE_BAND) * fade;
        };
        if (variant === "hex") {
          const { q, r } = pixelToAxial(px, py, HEX_SIZE);
          const kRing = Math.ceil((RIPPLE_RADIUS + RIPPLE_BAND) / (SQRT3 * HEX_SIZE)) + 1;
          for (const off of axialRing(q, r, kRing)) {
            const cell = hexIndex.get(`${off.q},${off.r}`);
            if (!cell) continue;
            const weight = light(Math.hypot(cell.cx - px, cell.cy - py));
            if (weight > 0) paintHex(cell, weight, 1, offY, weight > 0.6);
          }
        } else if (rhombs) {
          for (const rhomb of rhombs.query(px, py, RIPPLE_RADIUS + RIPPLE_BAND)) {
            const weight = light(Math.hypot(rhomb.center.x - px, rhomb.center.y - py));
            if (weight > 0) paintRhomb(rhomb, weight, 1, offY, weight > 0.6);
          }
        }
      }
    };

    const drawFrame = (now: number) => {
      const offY = Math.round(-PARALLAX * (window.scrollY || 0) * dpr) / dpr;
      ctx.clearRect(0, 0, w, h);
      if (staticLayer) {
        ctx.drawImage(staticLayer, -margin, -margin + offY, staticLayer.width / dpr, staticLayer.height / dpr);
      }
      if (!reduced) drawDynamic(now, offY);
      if (maskCanvas) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = QUIET_STRENGTH;
        ctx.drawImage(maskCanvas, 0, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
    };

    const drawDynamic = (now: number, offY: number) => {
      const t = now / 1000;
      const idle = !finePointer || !pointer.inside || now - pointer.lastMove > IDLE_AFTER_MS;
      if (idle) {
        pointer.tx = w / 2 + Math.sin(t * 0.21) * w * 0.3;
        pointer.ty = h / 2 + Math.sin(t * 0.157 + 1.3) * h * 0.3;
      } else {
        pointer.tx = pointer.x;
        pointer.ty = pointer.y;
      }
      const targetStrength = idle ? IDLE_STRENGTH : 1;
      if (!pointer.started) {
        pointer.sx = pointer.tx;
        pointer.sy = pointer.ty;
        pointer.strength = targetStrength;
        pointer.started = true;
      }
      pointer.sx += (pointer.tx - pointer.sx) * LENS_LERP;
      pointer.sy += (pointer.ty - pointer.sy) * LENS_LERP;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;

      drawLens(pointer.sx + margin, pointer.sy + margin - offY, pointer.strength, offY);
      drawRipples(now, offY);
    };

    const frame = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      drawFrame(now);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf === 0 && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      pointer.lastMove = performance.now();
    };
    const onDown = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      pointer.lastMove = performance.now();
      ripples.push({ x: event.clientX, y: event.clientY, t0: performance.now() });
      if (ripples.length > 6) ripples.shift();
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onVisibility = () => {
      if (!document.hidden && !reduced) start();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("resize", resize);
    let dprQuery: MediaQueryList | null = null;
    const onDprChange = () => {
      resize();
      watchDpr();
    };
    const watchDpr = () => {
      dprQuery?.removeEventListener?.("change", onDprChange);
      dprQuery = window.matchMedia?.(`(resolution: ${window.devicePixelRatio || 1}dppx)`) ?? null;
      dprQuery?.addEventListener?.("change", onDprChange);
    };
    watchDpr();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const observed = new Set<Element>();
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleMeasure);
    const syncObserved = () => {
      if (!resizeObserver) return;
      const current = new Set(document.querySelectorAll(QUIET_SELECTOR));
      for (const el of observed) {
        if (!current.has(el)) {
          resizeObserver.unobserve(el);
          observed.delete(el);
        }
      }
      for (const el of current) {
        if (!observed.has(el)) {
          resizeObserver.observe(el);
          observed.add(el);
        }
      }
    };
    const mutationObserver =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(() => {
            syncObserved();
            scheduleMeasure();
          });
    mutationObserver?.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-bg-quiet", "class", "style", "hidden"],
    });
    resizeObserver?.observe(document.body);

    resize();
    syncObserved();
    if (!reduced) start();

    return () => {
      stop();
      if (measureRaf !== 0) cancelAnimationFrame(measureRaf);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      dprQuery?.removeEventListener?.("change", onDprChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return <canvas ref={ref} className={styles.canvas} data-variant={variant} aria-hidden="true" />;
}
