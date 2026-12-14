/**
 * Pointy-top hexagon math in axial coordinates. `size` is the circumradius
 * (center to vertex), so the flat-to-flat width is sqrt(3) * size and the
 * horizontal center spacing is sqrt(3) * size.
 */

export interface Vec {
  x: number;
  y: number;
}

export const SQRT3 = Math.sqrt(3);

/** Axial (q, r) to pixel center of the cell. */
export function axialToPixel(q: number, r: number, size: number): Vec {
  return {
    x: size * SQRT3 * (q + r / 2),
    y: size * 1.5 * r,
  };
}

/** Pixel to the axial coordinates of the nearest cell (cube rounding). */
export function pixelToAxial(x: number, y: number, size: number): { q: number; r: number } {
  const qf = (SQRT3 / 3) * x - y / 3;
  const rf = (2 / 3) * y;
  const sf = -qf - rf;
  let q = Math.round(qf / size);
  let r = Math.round(rf / size);
  const s = Math.round(sf / size);
  const dq = Math.abs(q - qf / size);
  const dr = Math.abs(r - rf / size);
  const ds = Math.abs(s - sf / size);
  if (dq > dr && dq > ds) q = -r - s;
  else if (dr > ds) r = -q - s;
  return { q, r };
}

/** The six corners of a pointy-top hexagon centered at (cx, cy). */
export function hexCorners(cx: number, cy: number, size: number): Vec[] {
  const corners: Vec[] = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    corners.push({ x: cx + size * Math.cos(angle), y: cy + size * Math.sin(angle) });
  }
  return corners;
}

export interface HexCell {
  q: number;
  r: number;
  cx: number;
  cy: number;
  corners: Vec[];
}

/**
 * All hex cells whose centers fall in [0, width] x [0, height], padded by two
 * radii so partial cells at the borders are included. Coordinates are in the
 * padded space the caller chooses.
 */
export function buildHexCells(width: number, height: number, size: number): HexCell[] {
  const cells: HexCell[] = [];
  const colStep = SQRT3 * size;
  const rowStep = 1.5 * size;
  const rows = Math.ceil(height / rowStep) + 4;
  for (let r = -2; r < rows; r += 1) {
    // x = colStep * (q + r/2), so the q range that can land inside the padded
    // rectangle shifts with r
    const qLo = Math.floor(-r / 2) - 3;
    const qHi = Math.ceil(width / colStep - r / 2) + 3;
    for (let q = qLo; q <= qHi; q += 1) {
      const { x, y } = axialToPixel(q, r, size);
      if (x < -2 * size || x > width + 2 * size || y < -2 * size || y > height + 2 * size) continue;
      cells.push({ q, r, cx: x, cy: y, corners: hexCorners(x, y, size) });
    }
  }
  return cells;
}

/**
 * Axial offsets of every cell whose center can lie within `radius` pixels of
 * the center of cell (q0, r0): all neighbors are sqrt(3) * size apart, so a
 * square of side 2k + 1 with k = ceil(radius / (sqrt(3) * size)) + 1 covers it.
 */
export function axialRing(q0: number, r0: number, k: number): { q: number; r: number }[] {
  const out: { q: number; r: number }[] = [];
  for (let dr = -k; dr <= k; dr += 1) {
    for (let dq = -k; dq <= k; dq += 1) {
      out.push({ q: q0 + dq, r: r0 + dr });
    }
  }
  return out;
}
