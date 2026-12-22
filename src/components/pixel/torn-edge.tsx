import styles from "./pixel.module.css";

const STEP = 8;
const COLS = 120;
const LEVELS = 4;

/** A stepped, never-flat tear: a seeded walk that wraps, so the tile repeats without a seam. */
function tear(seed: number) {
  let a = seed;
  const rand = () => {
    a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff;
    return a / 0x7fffffff;
  };
  const heights: number[] = [];
  let level = 2;
  for (let i = 0; i < COLS; i += 1) {
    if (rand() < 0.62) level += rand() < 0.5 ? -1 : 1;
    level = Math.max(1, Math.min(LEVELS, level));
    if (i > COLS - 4) level = Math.round(level + (2 - level) / 2);
    heights.push(level);
  }
  return heights;
}

const outline = (heights: number[], lift: number) =>
  `M0 ${STEP * (LEVELS + 1)}${heights.map((h, i) => `V${STEP * (LEVELS + 1 - h) - lift}H${(i + 1) * STEP}`).join("")}V${STEP * (LEVELS + 1)}z`;

/** The torn top (or bottom) edge of a sheet of paper, drawn over its neighbour in the sheet's own colour. */
export function TornEdge({ seed, bottom = false }: { seed: number; bottom?: boolean }) {
  const heights = tear(seed);
  const id = `tear-${seed}`;
  const height = STEP * (LEVELS + 1);
  return (
    <svg className={bottom ? `${styles.torn} ${styles.tornBottom}` : styles.torn} width="100%" height={height} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={COLS * STEP} height={height} patternUnits="userSpaceOnUse">
          <path d={outline(heights, STEP / 2)} className={styles.tornFibre} />
          <path d={outline(heights, 0)} className={styles.tornSheet} />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
}
