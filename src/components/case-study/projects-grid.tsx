"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";
import styles from "./case-study.module.css";

const FILTERS = ["All", "LLM agents", "Fine-tuning", "Recommenders"];

/** Filter chips + the project card grid for the /projects index. */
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
      <ol className={styles.cards} aria-label="All projects">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} level={2} linkTitle />
        ))}
      </ol>
    </>
  );
}
