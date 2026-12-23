import type { CSSProperties } from "react";
import { CountUp } from "@/components/interactive/count-up";
import styles from "./ui.module.css";

type StatItem = {
  value: string;
  label: string;
  accent?: boolean;
};

export function StatStrip({ items }: { items: StatItem[] }) {
  const cols = Math.min(4, Math.max(1, items.length));
  return (
    <ul className={styles.statStrip} style={{ "--stat-cols": String(cols) } as CSSProperties}>
      {items.map((item) => (
        <li key={`${item.label}-${item.value}`} className={styles.statItem}>
          <CountUp value={item.value} className={item.accent ? `${styles.statValue} ${styles.statValueAccent}` : styles.statValue} />
          <span className={styles.statLabel}>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export type { StatItem };
