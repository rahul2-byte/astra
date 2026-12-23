import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui";
import { TornEdge } from "./torn-edge";
import styles from "./band.module.css";

type BandProps = {
  id: string;
  index: string;
  title: string;
  /** Which paper the section is printed on. "pad" is the bare squared pad, with no torn edge of its own. */
  paper: "white" | "green" | "last" | "pad";
  /** Seed for the tear, so every sheet rips differently. */
  seed?: number;
  /** Tear the bottom edge too, for a sheet that lies on the bare pad. */
  tornBottom?: boolean;
  action?: ReactNode;
  children: ReactNode;
};

/** A full-width sheet of paper with a pixel-torn edge, holding one numbered section. */
export function Band({ id, index, title, paper, seed = 1, tornBottom = false, action, children }: BandProps) {
  return (
    <section id={id} className={`${styles.band} ${styles[paper]}`} aria-labelledby={`${id}-title`} data-sheet={paper === "pad" ? undefined : true}>
      {paper === "pad" ? null : <TornEdge seed={seed} />}
      <div className={styles.inner}>
        <SectionHeading index={index} title={title} id={`${id}-title`} action={action} />
        {children}
      </div>
      {tornBottom ? <TornEdge seed={seed + 100} bottom /> : null}
    </section>
  );
}
