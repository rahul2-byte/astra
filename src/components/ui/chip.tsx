import type { ReactNode } from "react";
import styles from "./ui.module.css";

type ChipProps = {
  children: ReactNode;
  tone?: "default" | "accent" | "live";
};

export function Chip({ children, tone = "default" }: ChipProps) {
  return (
    <span className={`${styles.chip} ${styles[`chip-${tone}`] ?? ""}`}>
      {tone === "live" ? <span className={styles.chipDot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
