import Link from "next/link";
import { Chip } from "@/components/ui";
import type { Project } from "@/content/projects";
import { ProjectPreview } from "@/components/case-study/project-preview";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { stickerFor } from "@/content/art";
import styles from "./home.module.css";

/** One project row. The title link stretches over the whole card; code and demo links sit above it. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className={`sheet ${styles.projectRow}`}>
      <span className={`tape ${styles.projectTape}`} aria-hidden="true" />
      <PixelSprite art={stickerFor[project.slug]} scale={5} sticker className={styles.projectSticker} />
      <div className={styles.projectPreview}>
        <ProjectPreview project={project} compact />
      </div>
      <div className={styles.projectBody}>
        <h3 className={styles.projectTitle}>
          <Link href={`/projects/${project.slug}`} className={styles.projectLink}>
            {project.title}
          </Link>
        </h3>
        <p className={styles.projectSummary}>{project.summary}</p>
        <div className={styles.chipRow} role="group" aria-label={`${project.title} tools`}>
          {project.tools.map((tool) => (
            <Chip key={tool}>{tool}</Chip>
          ))}
        </div>
      </div>
      <div className={styles.projectSide}>
        <p>
          <span className={styles.metricValue}>{project.cardMetric.value}</span>
          <span className={styles.metricLabel}>{project.cardMetric.label}</span>
        </p>
        <div className={styles.projectLinks}>
          <span className={styles.projectRead} aria-hidden="true">Read case study →</span>
          <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository on GitHub`}>
            Code ↗
          </a>
          {project.liveDemo ? (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} live demo`}>
              Live demo ↗
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}
