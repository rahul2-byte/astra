import type { ReactNode } from "react";
import { CopyLinkButton } from "@/components/interactive/copy-link-button";
import styles from "./ui.module.css";

type SectionHeadingProps = {
  index: string;
  title: string;
  id?: string;
  action?: ReactNode;
  /** Element id (usually the enclosing section) that the "#" button links to. Omit for no button. */
  copyLinkId?: string;
};

export function SectionHeading({ index, title, id, action, copyLinkId }: SectionHeadingProps) {
  return (
    <h2 id={id} className={styles.sectionHeading}>
      <span className={styles.sectionHeadingTitle}>
        <span className={styles.sectionIndex}>{index}</span>
        <span className={styles.sectionSlash} aria-hidden="true">/</span>
        {title}
        {copyLinkId ? <CopyLinkButton targetId={copyLinkId} label={title} /> : null}
      </span>
      {action ? <span className={styles.sectionAction}>{action}</span> : null}
    </h2>
  );
}
