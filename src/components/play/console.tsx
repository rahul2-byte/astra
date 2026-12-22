import type { CSSProperties, ReactNode } from "react";
import { cardColor } from "@/content/art";
import styles from "./play.module.css";

type Props = {
  slug: string;
  /** What to do, in one line. */
  goal: string;
  /** What the screen shows. */
  children: ReactNode;
  /** The buttons on the body of the console. */
  controls: ReactNode;
};

/** A handheld in the project's colour: a screen on top, the demo's real controls below. */
export function Console({ slug, goal, children, controls }: Props) {
  return (
    <div className={styles.console} style={{ "--card": cardColor[slug] } as CSSProperties}>
      <div className={styles.bezel}>
        <p className={styles.goal}>{goal}</p>
        <div className={styles.lcd}>{children}</div>
      </div>
      <div className={styles.controls}>{controls}</div>
      <span className={styles.speaker} aria-hidden="true"><i /><i /><i /><i /></span>
    </div>
  );
}

export function Key({ children, onClick, on, big, disabled }: { children: ReactNode; onClick: () => void; on?: boolean; big?: boolean; disabled?: boolean }) {
  return (
    <button type="button" className={big ? `${styles.key} ${styles.big}` : styles.key} aria-pressed={on} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
