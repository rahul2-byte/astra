"use client";

import { useEffect, useState } from "react";
import styles from "./case-study.module.css";

export type TocSection = { id: string; num: string; label: string };

/** Sticky table of contents; the section in view is highlighted via IntersectionObserver. */
export function Toc({ sections }: { sections: TocSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          setActive((current) => (entry.isIntersecting ? id : current === id ? "" : current));
        }
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <ol className={styles.tocList}>
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={isActive ? `${styles.tocLink} ${styles.tocActive}` : styles.tocLink}
                aria-current={isActive ? "true" : undefined}
              >
                <span className={styles.tocBar} aria-hidden="true" />
                {isActive ? <span className={styles.tocPixel} aria-hidden="true" /> : null}
                {section.num} {section.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
