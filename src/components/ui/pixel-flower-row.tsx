import styles from "./ui.module.css";

const PETALS = ["var(--accent)", "var(--pink)", "var(--orange)"];
const WIDTHS = [20, 15, 20, 25, 15, 20, 25, 15, 20, 15, 25, 20];

function Flower({ width, petal }: { width: number; petal: string }) {
  const height = Math.round((width * 7) / 5);
  return (
    <svg width={width} height={height} viewBox="0 0 5 7" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <rect x="2" y="0" width="1" height="1" fill={petal} />
      <rect x="1" y="1" width="1" height="1" fill={petal} />
      <rect x="3" y="1" width="1" height="1" fill={petal} />
      <rect x="2" y="1" width="1" height="1" fill="var(--ink)" />
      <rect x="2" y="2" width="1" height="1" fill={petal} />
      <rect x="2" y="3" width="1" height="4" fill="var(--accent)" />
      <rect x="3" y="4" width="1" height="1" fill="var(--accent)" />
    </svg>
  );
}

export function PixelFlowerRow() {
  return (
    <div className={styles.flowerRow} aria-hidden="true">
      {WIDTHS.map((width, i) => (
        <Flower key={i} width={width} petal={PETALS[i % PETALS.length]} />
      ))}
    </div>
  );
}
