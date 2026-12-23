import type { ReactNode } from "react";
import styles from "./ui.module.css";

type CaveatProps = {
  label?: string;
  children: ReactNode;
};

export function Caveat({ label = "CAVEAT", children }: CaveatProps) {
  return (
    <div className={styles.caveat}>
      <span className={styles.caveatLabel}>{label}</span>
      <div className={styles.caveatBody}>{children}</div>
    </div>
  );
}
