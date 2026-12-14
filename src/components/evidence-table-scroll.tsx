"use client";

import type { KeyboardEvent, ReactNode } from "react";
import styles from "@/components/case-study/case-study.module.css";

type EvidenceTableScrollProps = {
  title: string;
  hintId?: string;
  /** Render a plain scroll region (no box) around a table that brings its own frame, e.g. the ui DataTable. */
  bare?: boolean;
  children: ReactNode;
};

export function EvidenceTableScroll({ title, hintId, bare = false, children }: EvidenceTableScrollProps) {
  function scrollWithArrowKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.currentTarget.scrollLeft += event.key === "ArrowRight" ? 48 : -48;
    event.preventDefault();
  }

  return (
    <div
      className={bare ? styles.tableRegion : "evidence-table-wrap"}
      role="region"
      aria-label={`${title} evidence table`}
      aria-describedby={hintId}
      tabIndex={0}
      onKeyDown={scrollWithArrowKeys}
    >
      {children}
    </div>
  );
}
