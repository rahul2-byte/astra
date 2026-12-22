"use client";

import { useState } from "react";
import { ProjectSpread } from "@/components/projects/project-spread";
import spreads from "@/components/projects/projects.module.css";
import { projects } from "@/content/projects";
import styles from "./case-study.module.css";

const FILTERS = ["All", "AI agents", "Document search", "Fine-tuning", "Recommenders"];

/** Filter chips + the project spreads for the /projects index. */
export function ProjectsGrid() {
  const [active, setActive] = useState("All");
  const visible = projects.filter((project) => active === "All" || project.group === active);

  return (
    <>
      <div className={styles.filterRow} role="group" aria-label="Filter projects">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={styles.filterChip}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <ol className={`${spreads.list} ${styles.spreads}`} aria-label="All projects">
        {visible.map((project) => (
          <ProjectSpread key={project.slug} project={project} level={2} />
        ))}
      </ol>
    </>
  );
}
