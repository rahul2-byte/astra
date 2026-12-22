"use client";

import { useState } from "react";
import { GameCard } from "@/components/projects/game-card";
import cards from "@/components/projects/game-card.module.css";
import { projects } from "@/content/projects";
import styles from "./case-study.module.css";

const FILTERS = ["All", ...new Set(projects.map(({ group }) => group))];

/** Filter chips + the deck of project cards for the /projects index. */
export function ProjectsGrid() {
  const [active, setActive] = useState("All");
  const visible = projects.filter((project) => active === "All" || project.group === active);

  return (
    <>
      <div className={styles.filterRow} role="group" aria-label="Filter projects">
        {FILTERS.map((filter) => (
          <button key={filter} type="button" className={styles.filterChip} aria-pressed={active === filter} onClick={() => setActive(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <ol className={`${cards.deck} ${styles.deck}`} aria-label="All projects">
        {visible.map((project) => <GameCard key={project.slug} project={project} level={2} />)}
      </ol>
    </>
  );
}
