import type { ReactNode } from "react";
import styles from "./resume.module.css";

/** A dot-matrix printer feeding out green-bar paper with sprocket holes and a torn end. */
export function Printout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={[styles.printout, className].filter(Boolean).join(" ")}>
      <div className={styles.printer} aria-hidden="true">
        <span className={styles.vents} />
        <span className={styles.lights}><i /><i /></span>
      </div>
      <div className={styles.feed}>
        <div className={styles.form}>{children}</div>
      </div>
    </div>
  );
}
