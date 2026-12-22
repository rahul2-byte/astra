import { GRID, PARAMS, SAMPLES, TEST, features, predict } from "./digit-net";

const best = (p: number[]) => p.indexOf(Math.max(...p));

describe("digit net", () => {
  it("has the size and test score the page states", () => {
    expect(PARAMS).toBe(64 * 32 + 32 + 32 * 10 + 10);
    expect(TEST).toEqual({ correct: 348, total: 360 });
  });

  it("reads the same 17 of 20 held-out samples as the Python model it was exported from", () => {
    expect(new Set(SAMPLES.map(({ label }) => label)).size).toBe(10);
    const right = SAMPLES.filter(({ label, cells }) => best(predict(cells)!) === label).length;
    expect([right, SAMPLES.length]).toEqual([17, 20]);
  });

  it("returns probabilities, and nothing for an empty pad", () => {
    expect(predict(SAMPLES[0].cells)!.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
    expect(predict(Array(GRID * GRID).fill(false))).toBeNull();
  });

  it("does not care where on the pad the digit is drawn", () => {
    const small = (dx: number, dy: number) =>
      Array.from({ length: GRID * GRID }, (_, i) => {
        const x = (i % GRID) - dx;
        const y = Math.floor(i / GRID) - dy;
        return x >= 0 && x < 2 && y >= 0 && y < 8;
      });
    expect(features(small(1, 1))).toEqual(features(small(9, 6)));
  });
});
