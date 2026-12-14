import { axialRing, axialToPixel, buildHexCells, hexCorners, pixelToAxial, SQRT3 } from "../hex";

describe("hex axial coordinates", () => {
  it("round-trips axial -> pixel -> axial exactly", () => {
    const size = 18;
    for (let q = -25; q <= 25; q += 1) {
      for (let r = -25; r <= 25; r += 1) {
        const p = axialToPixel(q, r, size);
        const back = pixelToAxial(p.x, p.y, size);
        expect(back.q).toBe(q);
        expect(back.r).toBe(r);
      }
    }
  });

  it("round-trips at a different radius too", () => {
    const size = 34;
    for (let q = -10; q <= 10; q += 1) {
      for (let r = -10; r <= 10; r += 1) {
        const p = axialToPixel(q, r, size);
        expect(pixelToAxial(p.x, p.y, size)).toEqual({ q, r });
      }
    }
  });

  it("snaps arbitrary pixels to the nearest cell center", () => {
    const size = 18;
    for (let i = 0; i < 2000; i += 1) {
      // deterministic pseudo-random points in a 640x480 box
      const x = ((i * 137.50781) % 640 + 640) % 640 - 320;
      const y = ((i * 89.36319) % 480 + 480) % 480 - 240;
      const { q, r } = pixelToAxial(x, y, size);
      const c = axialToPixel(q, r, size);
      // the farthest any point can be from the nearest hex center is one circumradius
      expect(Math.hypot(x - c.x, y - c.y)).toBeLessThanOrEqual(size + 1e-9);
    }
  });

  it("lays out pointy-top hexagons with sqrt(3)*size horizontal spacing", () => {
    const size = 18;
    expect(axialToPixel(1, 0, size).x - axialToPixel(0, 0, size).x).toBeCloseTo(SQRT3 * size, 12);
    expect(axialToPixel(0, 1, size).y - axialToPixel(0, 0, size).y).toBeCloseTo(1.5 * size, 12);
  });

  it("returns six corners, each one radius from the center", () => {
    const corners = hexCorners(100, 50, 18);
    expect(corners).toHaveLength(6);
    for (const c of corners) {
      expect(Math.hypot(c.x - 100, c.y - 50)).toBeCloseTo(18, 9);
    }
  });

  it("builds cells that cover the padded viewport", () => {
    const width = 800;
    const height = 600;
    const size = 18;
    const cells = buildHexCells(width, height, size);
    expect(cells.length).toBeGreaterThan(500);
    for (let x = 0; x <= width; x += 40) {
      for (let y = 0; y <= height; y += 40) {
        const { q, r } = pixelToAxial(x, y, size);
        const c = axialToPixel(q, r, size);
        const near = cells.some((cell) => cell.q === q && cell.r === r);
        expect(near).toBe(true);
        expect(Math.hypot(x - c.x, y - c.y)).toBeLessThanOrEqual(size + 1e-9);
      }
    }
  });

  it("axialRing covers every cell center within the radius", () => {
    const size = 18;
    const k = 7;
    const ring = axialRing(3, -2, k);
    expect(ring).toHaveLength((2 * k + 1) ** 2);
    const radius = 160;
    const { q, r } = { q: 3, r: -2 };
    const center = axialToPixel(q, r, size);
    for (let dq = -20; dq <= 20; dq += 1) {
      for (let dr = -20; dr <= 20; dr += 1) {
        const p = axialToPixel(q + dq, r + dr, size);
        if (Math.hypot(p.x - center.x, p.y - center.y) <= radius) {
          expect(ring.some((o) => o.q === q + dq && o.r === r + dr)).toBe(true);
        }
      }
    }
  });
});
