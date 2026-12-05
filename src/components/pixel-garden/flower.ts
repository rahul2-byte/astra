import { CELL, PALETTE } from "./palette";

/** Bloom bitmaps. P = petal, C = centre, "." = empty. Stage grows with `bloom`. */
const BUD = ["..", "LL", "LL"];
const BLOOM_1 = [".P.", "PCP", ".P."];
const BLOOM_2 = ["..P..", ".PPP.", "PPCPP", ".PPP.", "..P.."];
const BLOOM_3 = ["..PPP..", ".PPPPP.", "PPPCPPP", "PPCCCPP", "PPPCPPP", ".PPPPP.", "..PPP.."];
export const BLOOMS: readonly (readonly string[])[] = [BUD, BLOOM_1, BLOOM_2, BLOOM_3];

export type Plant = {
  /** Base x, in CSS pixels. */
  x: number;
  /** Stem height, in cells. */
  h: number;
  petalA: string;
  petalB: string;
  center: string;
  phase: number;
  /** 0..1: how open the bloom is. */
  bloom: number;
  /** Current sway amplitude, in cells. */
  sway: number;
};

export function stageFor(bloom: number) {
  return bloom < 0.2 ? 0 : bloom < 0.45 ? 1 : bloom < 0.75 ? 2 : 3;
}

function square(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x * scale), Math.round(y * scale), Math.ceil(CELL * scale), Math.ceil(CELL * scale));
}

/** Where the bloom's centre sits, in CSS pixels, so petals can scatter from it. */
export function bloomCenter(plant: Plant, baseY: number, now: number) {
  const hc = Math.max(3, Math.round(plant.h * (0.6 + 0.4 * plant.bloom)));
  const dx = Math.round(Math.sin(now / 1000 * 1.7 + plant.phase) * plant.sway);
  return { x: plant.x + dx * CELL, y: baseY - hc * CELL };
}

/** Draws one pixel plant. Everything lands on the 4px grid, so it stays chunky and square. */
export function drawPlant(ctx: CanvasRenderingContext2D, plant: Plant, baseY: number, scale: number, now: number) {
  const hc = Math.max(3, Math.round(plant.h * (0.6 + 0.4 * plant.bloom)));
  const t = now / 1000 * 1.7 + plant.phase;
  const offset = (i: number) => Math.round(Math.sin(t) * plant.sway * Math.pow(i / hc, 2));

  for (let i = 0; i < hc; i += 1) {
    square(ctx, plant.x + offset(i) * CELL, baseY - (i + 1) * CELL, scale, PALETTE.green);
  }
  for (const frac of [0.32, 0.55]) {
    const i = Math.round(hc * frac);
    const left = frac < 0.4;
    const x = plant.x + offset(i) * CELL;
    const y = baseY - (i + 1) * CELL;
    square(ctx, x + (left ? -CELL : CELL), y, scale, PALETTE.light);
    square(ctx, x + (left ? -2 * CELL : 2 * CELL), y - CELL, scale, PALETTE.light);
  }

  const bitmap = BLOOMS[stageFor(plant.bloom)];
  const rows = bitmap.length, cols = bitmap[0].length;
  const topX = plant.x + offset(hc) * CELL - Math.floor(cols / 2) * CELL;
  const topY = baseY - hc * CELL - Math.floor(rows / 2) * CELL;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const ch = bitmap[r][c];
      if (ch === ".") continue;
      let color: string;
      if (ch === "L") color = PALETTE.light;
      else if (ch === "C") color = plant.center;
      else {
        const edge = bitmap[r - 1]?.[c] === "." || bitmap[r + 1]?.[c] === "." || bitmap[r]?.[c - 1] === "." || bitmap[r]?.[c + 1] === "." || r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
        color = edge ? plant.petalB : (r + c) % 2 === 0 ? plant.petalA : plant.petalB;
      }
      square(ctx, topX + c * CELL, topY + r * CELL, scale, color);
    }
  }
}

export type Petal = { x: number; y: number; vx: number; vy: number; life: number; color: string };

export function spawnPetals(list: Petal[], x: number, y: number, colors: readonly string[], count: number, random: () => number) {
  for (let i = 0; i < count; i += 1) {
    list.push({ x, y, vx: (random() - 0.5) * 90, vy: -20 - random() * 60, life: 1.1 + random() * 0.9, color: colors[Math.floor(random() * colors.length)] });
  }
}

/** Moves petals and draws them as single cells. Returns whether any are left. */
export function stepPetals(ctx: CanvasRenderingContext2D, list: Petal[], dt: number, scale: number) {
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const p = list[i];
    p.life -= dt;
    if (p.life <= 0) { list.splice(i, 1); continue; }
    p.vy += 120 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    square(ctx, Math.round(p.x / CELL) * CELL, Math.round(p.y / CELL) * CELL, scale, p.color);
  }
  return list.length > 0;
}
