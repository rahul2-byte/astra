import { PALETTE, sprites, type SpriteName } from "./sprites";
import styles from "./pixel.module.css";

type Props = {
  /** A named sprite, or raw rows. */
  art: SpriteName | string[];
  /** Screen pixels per art pixel. */
  scale?: number;
  /** Cut it out of white paper: a one-pixel paper margin and a drop shadow. */
  sticker?: boolean;
  className?: string;
};

/** One path per colour, runs merged, so a sprite is a handful of nodes. */
export function paths(rows: string[]) {
  const out: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const key = row[x];
      let end = x + 1;
      while (row[end] === key) end += 1;
      if (key !== ".") out[key] = `${out[key] ?? ""}M${x} ${y}h${end - x}v1h${x - end}z`;
      x = end;
    }
  });
  return Object.entries(out);
}

/** The art grown by one pixel in every direction, as rows one wider on each side. */
function margin(rows: string[]) {
  const filled = (x: number, y: number) => (rows[y]?.[x] ?? ".") !== ".";
  const width = Math.max(...rows.map((row) => row.length));
  return Array.from({ length: rows.length + 2 }, (_, y) => Array.from({ length: width + 2 }, (_, x) => {
    for (let dy = -2; dy <= 0; dy += 1) for (let dx = -2; dx <= 0; dx += 1) if (filled(x + dx, y + dy)) return "w";
    return ".";
  }).join(""));
}

export function PixelSprite({ art, scale = 4, sticker = false, className }: Props) {
  const rows: string[] = typeof art === "string" ? sprites[art] : art;
  const pad = sticker ? 1 : 0;
  const width = Math.max(...rows.map((row) => row.length)) + pad * 2;
  const height = rows.length + pad * 2;
  return (
    <svg
      className={[styles.sprite, sticker ? styles.sticker : "", className].filter(Boolean).join(" ")}
      width={width * scale}
      height={height * scale}
      viewBox={`${-pad} ${-pad} ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {sticker ? <path d={paths(margin(rows))[0][1]} transform="translate(-1 -1)" fill="#fff" /> : null}
      {paths(rows).map(([key, d]) => <path key={key} d={d} fill={PALETTE[key]} />)}
    </svg>
  );
}
