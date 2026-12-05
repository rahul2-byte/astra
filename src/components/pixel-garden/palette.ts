/** The one palette for all pixel art: reference tokens, including --flower-dark and --flower-light. */
export const PALETTE = {
  green: "#00ef65",
  pink: "#ff3c5e",
  orange: "#ff8a3c",
  dark: "#08160b",
  light: "#3dff92",
} as const;

export const PETAL_PAIRS: ReadonlyArray<readonly [string, string]> = [
  [PALETTE.pink, PALETTE.orange],
  [PALETTE.orange, PALETTE.pink],
  [PALETTE.light, PALETTE.pink],
  [PALETTE.pink, PALETTE.light],
];

/** One chunky square, in CSS pixels. */
export const CELL = 4;

/** Seeded generator so a given page lays out the same way on server and client. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
