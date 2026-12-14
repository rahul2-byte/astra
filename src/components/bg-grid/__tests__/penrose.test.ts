import { buildPenrose, dist, pentagridOffsets, pentagridRhombs, PHI, RhombGrid, type Rhomb } from "../penrose";
import type { Vec } from "../hex";

const patch = (seed = 7, radius = 40) => pentagridRhombs({ seed, cx: 4321.5, cy: -2750.25, radius });

const angleAt = (a: Vec, b: Vec, c: Vec): number => {
  const v1 = { x: a.x - b.x, y: a.y - b.y };
  const v2 = { x: c.x - b.x, y: c.y - b.y };
  const cos = (v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y));
  return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI;
};

const area = (r: Rhomb): number => {
  let s = 0;
  for (let i = 0; i < 4; i += 1) {
    const a = r.p[i];
    const b = r.p[(i + 1) % 4];
    s += a.x * b.y - b.x * a.y;
  }
  return Math.abs(s) / 2;
};

const inside = (r: Rhomb, x: number, y: number): boolean => {
  let sign = 0;
  for (let i = 0; i < 4; i += 1) {
    const a = r.p[i];
    const b = r.p[(i + 1) % 4];
    const cross = (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x);
    if (Math.abs(cross) < 1e-12) continue;
    const s = Math.sign(cross);
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }
  return true;
};

describe("pentagrid penrose", () => {
  it("offsets sum to zero", () => {
    const g = pentagridOffsets(3);
    expect(g).toHaveLength(5);
    expect(Math.abs(g.reduce((a, b) => a + b, 0))).toBeLessThan(1e-12);
  });

  it("produces only unit-edge thick (72/108) and thin (36/144) rhombs", () => {
    const rhombs = patch();
    expect(rhombs.length).toBeGreaterThan(1000);
    for (const r of rhombs) {
      for (let i = 0; i < 4; i += 1) expect(Math.abs(dist(r.p[i], r.p[(i + 1) % 4]) - 1)).toBeLessThan(1e-6);
      const acute = angleAt(r.p[3], r.p[0], r.p[1]);
      const want = r.thick ? 72 : 36;
      const a0 = angleAt(r.p[3], r.p[0], r.p[1]);
      const a1 = angleAt(r.p[0], r.p[1], r.p[2]);
      expect(Math.abs(a0 - want) < 1e-6 || Math.abs(a0 - (180 - want)) < 1e-6).toBe(true);
      expect(Math.abs(a0 + a1 - 180)).toBeLessThan(1e-6);
      expect(acute).toBeGreaterThan(0);
    }
  });

  it("has a thick:thin ratio within 2% of phi", () => {
    const rhombs = patch(11, 90);
    const thick = rhombs.filter((r) => r.thick).length;
    const thin = rhombs.length - thick;
    expect(Math.abs(thick / thin / PHI - 1)).toBeLessThan(0.02);
  });

  it("is deterministic per seed and differs between seeds", () => {
    const sig = (rs: Rhomb[]) => rs.slice(0, 50).map((r) => `${r.thick}:${r.center.x.toFixed(6)},${r.center.y.toFixed(6)}`).join("|");
    expect(sig(patch(1))).toBe(sig(patch(1)));
    expect(sig(patch(1))).not.toBe(sig(patch(2)));
    const t = (s: number) => buildPenrose({ width: 400, height: 300, seed: s }).map((r) => r.thick).join("");
    expect(t(5)).toBe(t(5));
    expect(t(5)).not.toBe(t(6));
  });

  it("tiles without overlap or gaps", () => {
    const rhombs = patch(5, 60);
    // every sampled interior point lies in exactly one rhomb
    const grid = new RhombGrid(rhombs, 8);
    let seed = 99;
    const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    for (let n = 0; n < 1500; n += 1) {
      const ang = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd()) * 30;
      const x = 4321.5 + rad * Math.cos(ang);
      const y = -2750.25 + rad * Math.sin(ang);
      const hits = grid.query(x, y, 2).filter((r) => inside(r, x, y));
      expect(hits).toHaveLength(1);
    }
    // area sum of rhombs centred in a square matches the square within 1%
    const half = 50;
    const sq = pentagridRhombs({ seed: 5, cx: 4321.5, cy: -2750.25, radius: 90 }).filter(
      (r) => Math.abs(r.center.x - 4321.5) <= half && Math.abs(r.center.y + 2750.25) <= half,
    );
    const total = sq.reduce((s, r) => s + area(r), 0);
    expect(Math.abs(total / (4 * half * half) - 1)).toBeLessThan(0.01);
  });

  it("buildPenrose covers 2560x1440 plus parallax margin at ~33px edges", () => {
    const rhombs = buildPenrose({ width: 2560, height: 1440, margin: 300, edge: 33 });
    const xs = rhombs.flatMap((r) => r.p.map((v) => v.x));
    const ys = rhombs.flatMap((r) => r.p.map((v) => v.y));
    expect(Math.min(...xs)).toBeLessThanOrEqual(0);
    expect(Math.max(...xs)).toBeGreaterThanOrEqual(2560 + 600);
    expect(Math.min(...ys)).toBeLessThanOrEqual(0);
    expect(Math.max(...ys)).toBeGreaterThanOrEqual(1440 + 600);
    expect(dist(rhombs[0].p[0], rhombs[0].p[1])).toBeCloseTo(33, 6);
  });
});
