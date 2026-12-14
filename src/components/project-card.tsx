"use client";

import Link from "next/link";
import { Chip } from "@/components/ui";
import { ProjectPreview } from "@/components/case-study/project-preview";
import { spotlightMove } from "@/components/interactive/spotlight";
import fx from "@/components/interactive/interactive.module.css";
import type { Project } from "@/content/projects";
import styles from "@/components/case-study/case-study.module.css";

const SHOWN_TOOLS = 3;

/** Project card with its own output as the preview panel; shared by the home page and the projects index. */
export function ProjectCard({ project, level = 3, linkTitle = false }: { project: Project; level?: 2 | 3; linkTitle?: boolean }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <li className={`${styles.card} ${fx.spotlight}`} onPointerMove={spotlightMove}>
      <div className={styles.cardPreview}>
        <ProjectPreview slug={project.slug} compact />
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <p className={styles.cardKicker}>{project.category.split(" · ")[0]}</p>
          {project.liveDemo ? <Chip tone="live">Live demo</Chip> : null}
        </div>
        <Heading className={styles.cardTitle}>
          {linkTitle ? <Link href={`/projects/${project.slug}`}>{project.title}</Link> : project.title}
        </Heading>
        <p className={styles.cardOne}>{project.summary}</p>
        <p className={styles.cardMetric}>
          <span className={styles.cardMetricValue}>{project.cardMetric.value}</span>
          <span className={styles.cardMetricLabel}>{project.cardMetric.label}</span>
        </p>
        <ul className={styles.cardChips} aria-label={`${project.title} tools`}>
          {project.tools.slice(0, SHOWN_TOOLS).map((tool) => (
            <li key={tool}>
              <Chip>{tool}</Chip>
            </li>
          ))}
        </ul>
        <div className={styles.cardLinks}>
          <Link className={styles.readLink} href={`/projects/${project.slug}`} aria-label={`Read ${project.title} case study`}>
            Read case study →
          </Link>
          <a
            className={styles.codeLink}
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} repository on GitHub`}
          >
            View code ↗
          </a>
        </div>
      </div>
    </li>
  );
}
