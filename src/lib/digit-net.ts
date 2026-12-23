import net from "./digit-net.json";

/** The pad is 16x16 on/off cells, stored row by row. */
export const GRID = 16;
export const PARAMS = net.params;
export const TEST = net.test;

function decode({ scale, data }: { scale: number; data: string }) {
  const bytes = atob(data);
  return Float32Array.from({ length: bytes.length }, (_, i) => ((bytes.charCodeAt(i) << 24) >> 24) * scale);
}

const [W1, B1, W2, B2] = net.layers.map(decode);
const IN = 64;
const HIDDEN = net.hidden;
const OUT = 10;

/** Handwritten digits from the held-out test split made in scripts/train-digit-net.py, so never seen in training. */
export const SAMPLES = net.samples.map(({ label, rows }) => ({
  label,
  cells: Array.from({ length: GRID * GRID }, (_, i) => {
    const row = parseInt(rows.slice(Math.floor(i / GRID) * 4, Math.floor(i / GRID) * 4 + 4), 16);
    return ((row >> (GRID - 1 - (i % GRID))) & 1) === 1;
  }),
}));

/** Crop to the ink, scale the long side to fill the frame, centre it, and pool to 8x8. Mirrors scripts/train-digit-net.py. */
export function features(cells: boolean[]): Float32Array | null {
  let x0 = GRID, y0 = GRID, x1 = -1, y1 = -1;
  cells.forEach((on, i) => {
    if (!on) return;
    const x = i % GRID;
    const y = Math.floor(i / GRID);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  });
  if (x1 < 0) return null;
  const w = x1 - x0 + 1;
  const h = y1 - y0 + 1;
  const step = Math.max(w, h) / GRID;
  const offX = (GRID - w / step) / 2;
  const offY = (GRID - h / step) / 2;
  const out = new Float32Array(IN);
  for (let v = 0; v < 32; v += 1) {
    const sy = Math.floor(((v + 0.5) / 2 - offY) * step);
    if (sy < 0 || sy >= h) continue;
    for (let u = 0; u < 32; u += 1) {
      const sx = Math.floor(((u + 0.5) / 2 - offX) * step);
      if (sx < 0 || sx >= w || !cells[(sy + y0) * GRID + sx + x0]) continue;
      out[(v >> 2) * 8 + (u >> 2)] += 1 / 16;
    }
  }
  return out;
}

/** Probability for each digit 0-9, or null for an empty pad. */
export function predict(cells: boolean[]): number[] | null {
  const input = features(cells);
  if (!input) return null;
  const hidden = Array.from({ length: HIDDEN }, (_, j) => {
    let sum = B1[j];
    for (let i = 0; i < IN; i += 1) sum += input[i] * W1[i * HIDDEN + j];
    return Math.max(0, sum);
  });
  const logits = Array.from({ length: OUT }, (_, k) => hidden.reduce((sum, value, j) => sum + value * W2[j * OUT + k], B2[k]));
  const top = Math.max(...logits);
  const exp = logits.map((value) => Math.exp(value - top));
  const total = exp.reduce((a, b) => a + b, 0);
  return exp.map((value) => value / total);
}
