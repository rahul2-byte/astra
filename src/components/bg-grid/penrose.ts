/**
 * Penrose P3 rhombus tiling generated with de Bruijn's pentagrid (dual grid)
 * method, so the result is a generic, locally 5-fold tiling with no global
 * symmetry centre.
 *
 * - Five families of parallel lines, family k with unit normal
 *   e_k = (cos 2*pi*k/5, sin 2*pi*k/5): lines {x : x . e_k + gamma_k = n}.
 * - Offsets gamma_k come from a seeded PRNG with sum(gamma_k) = 0 (a true P3)
 *   and are kept away from the singular case where three lines meet.
 * - Each intersection of a line of family j with a line of family k (j < k)
 *   becomes one rhomb. With K_l = ceil(x . e_l + gamma_l) at the crossing
 *   point (K_j, K_k are the integer line indices), the four corners are
 *   sum_l K_l e_l with (K_j, K_k) in {n_j, n_j+1} x {n_k, n_k+1}. The rhomb is
 *   thick (72/108 degrees) when |j-k| is 1 or 4 and thin (36/144 degrees)
 *   otherwise.
 * - The window is sampled around a point thousands of edge lengths from the
 *   origin and rotated by a random global angle.
 */

import type { Vec } from "./hex";

export const PHI = (1 + Math.sqrt(5)) / 2;

export const dist = (a: Vec, b: Vec): number => Math.hypot(a.x - b.x, a.y - b.y);

export interface Rhomb {
  /** True for the fat 72-degree rhombus, false for the thin 36-degree one. */
  thick: boolean;
  /** Four corners in order around the rhombus. */
  p: [Vec, Vec, Vec, Vec];
  center: Vec;
}

/** Small deterministic PRNG (mulberry32). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const E = Array.from({ length: 5 }, (_, k) => ({
  x: Math.cos((2 * Math.PI * k) / 5),
  y: Math.sin((2 * Math.PI * k) / 5),
}));

/** Offsets with sum exactly 0, each well away from integers/degenerate values. */
export function pentagridOffsets(seed: number): number[] {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const g = [0, 1, 2, 3].map(() => 0.1 + 0.8 * rnd() - 0.5);
    g.push(-(g[0] + g[1] + g[2] + g[3]));
    // non-singular: no offset (or pair sum) sits at an integer where lines could coincide
    const frac = (v: number) => Math.abs(v - Math.round(v));
    let ok = true;
    for (let i = 0; i < 5 && ok; i += 1) {
      if (frac(g[i]) < 0.05) ok = false;
      for (let j = i + 1; j < 5 && ok; j += 1) if (frac(g[i] + g[j]) < 0.05) ok = false;
    }
    if (ok) return g;
  }
  return [0.13, 0.21, -0.07, 0.31, -0.58];
}

export interface PatchOptions {
  seed: number;
  /** Window centre in unit-edge tiling coordinates. */
  cx: number;
  cy: number;
  /** Window radius in unit-edge tiling coordinates. */
  radius: number;
}

/**
 * All rhombs (unit edge, untransformed tiling coordinates) whose generating
 * grid crossing lies in the disc of the given centre and radius.
 */
export function pentagridRhombs({ seed, cx, cy, radius }: PatchOptions): Rhomb[] {
  const gamma = pentagridOffsets(seed);
  // tiling position of a grid point x is ~ 2.5 x, up to a bounded offset
  const gx = cx / 2.5;
  const gy = cy / 2.5;
  const gr = (radius + 4) / 2.5;
  const out: Rhomb[] = [];
  const K = [0, 0, 0, 0, 0];
  for (let j = 0; j < 4; j += 1) {
    for (let k = j + 1; k < 5; k += 1) {
      const ej = E[j];
      const ek = E[k];
      const det = ej.x * ek.y - ej.y * ek.x;
      const thick = k - j === 1 || k - j === 4;
      const cj = gx * ej.x + gy * ej.y;
      const ck = gx * ek.x + gy * ek.y;
      // x . e_j = a, x . e_k = b, a = n_j - gamma_j
      for (let nj = Math.ceil(cj + gamma[j] - gr); nj <= Math.floor(cj + gamma[j] + gr); nj += 1) {
        const a = nj - gamma[j];
        for (let nk = Math.ceil(ck + gamma[k] - gr); nk <= Math.floor(ck + gamma[k] + gr); nk += 1) {
          const b = nk - gamma[k];
          const x = (a * ek.y - b * ej.y) / det;
          const y = (b * ej.x - a * ek.x) / det;
          if (Math.hypot(x - gx, y - gy) > gr) continue;
          let sx = 0;
          let sy = 0;
          for (let l = 0; l < 5; l += 1) {
            K[l] = l === j ? nj : l === k ? nk : Math.ceil(x * E[l].x + y * E[l].y + gamma[l]);
            if (l !== j && l !== k) {
              sx += K[l] * E[l].x;
              sy += K[l] * E[l].y;
            }
          }
          const corner = (da: number, db: number): Vec => ({
            x: sx + (nj + da) * ej.x + (nk + db) * ek.x,
            y: sy + (nj + da) * ej.y + (nk + db) * ek.y,
          });
          const p: [Vec, Vec, Vec, Vec] = [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
          out.push({
            thick,
            p,
            center: {
              x: (p[0].x + p[2].x) / 2,
              y: (p[0].y + p[2].y) / 2,
            },
          });
        }
      }
    }
  }
  return out;
}

export const DEFAULT_SEED = 20240917;

export interface PenroseOptions {
  /** Visible viewport width in CSS pixels. */
  width: number;
  /** Visible viewport height in CSS pixels. */
  height: number;
  /** Rhombus edge length in CSS pixels. */
  edge?: number;
  /** Extra margin on every side, for the scroll parallax. */
  margin?: number;
  seed?: number;
}

/**
 * Build a generic Penrose tiling covering the viewport plus `margin` on every
 * side. Coordinates live in the padded space [0, width + 2*margin] x
 * [0, height + 2*margin]. The seed fixes the grid offsets, a random global
 * rotation and a window centre thousands of edges from the origin, so the
 * same seed always gives the same tiling and no symmetry centre is visible.
 */
export function buildPenrose({
  width,
  height,
  edge = 33,
  margin = 0,
  seed = DEFAULT_SEED,
}: PenroseOptions): Rhomb[] {
  const pad = Math.max(0, margin);
  const paddedW = width + 2 * pad;
  const paddedH = height + 2 * pad;
  const rnd = mulberry32(seed ^ 0x9e3779b9);
  const theta = rnd() * Math.PI * 2;
  const far = 3000 + rnd() * 5000;
  const dir = rnd() * Math.PI * 2;
  const cx = far * Math.cos(dir);
  const cy = far * Math.sin(dir);
  const radius = Math.hypot(paddedW, paddedH) / 2 / edge + 2;
  const patch = pentagridRhombs({ seed, cx, cy, radius });
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const mapPoint = (v: Vec): Vec => {
    const ux = v.x - cx;
    const uy = v.y - cy;
    return {
      x: (ux * cos - uy * sin) * edge + paddedW / 2,
      y: (ux * sin + uy * cos) * edge + paddedH / 2,
    };
  };
  return patch.map((r) => {
    const p = r.p.map(mapPoint) as [Vec, Vec, Vec, Vec];
    return { thick: r.thick, p, center: mapPoint(r.center) };
  });
}

/** Coarse spatial hash over rhombus centers for lens/ripple lookups. */
export class RhombGrid {
  private cell: number;
  private bins = new Map<string, Rhomb[]>();

  constructor(rhombs: Rhomb[], cell = 160) {
    this.cell = cell;
    for (const r of rhombs) {
      const key = this.keyOf(r.center.x, r.center.y);
      const list = this.bins.get(key);
      if (list) list.push(r);
      else this.bins.set(key, [r]);
    }
  }

  private keyOf(x: number, y: number): string {
    return `${Math.floor(x / this.cell)},${Math.floor(y / this.cell)}`;
  }

  /** All rhombs whose center is within `radius` of (x, y). */
  query(x: number, y: number, radius: number): Rhomb[] {
    const out: Rhomb[] = [];
    const k = Math.ceil(radius / this.cell);
    const bx = Math.floor(x / this.cell);
    const by = Math.floor(y / this.cell);
    for (let iy = by - k; iy <= by + k; iy += 1) {
      for (let ix = bx - k; ix <= bx + k; ix += 1) {
        const list = this.bins.get(`${ix},${iy}`);
        if (!list) continue;
        for (const r of list) {
          if (Math.hypot(r.center.x - x, r.center.y - y) <= radius) out.push(r);
        }
      }
    }
    return out;
  }
}
