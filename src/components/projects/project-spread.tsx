import Link from "next/link";
import { Button, Chip } from "@/components/ui";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { stickerFor } from "@/content/art";
import type { Project } from "@/content/projects";
import { showcase } from "@/content/showcase";
import { ProjectVisual } from "./project-visual";
import styles from "./projects.module.css";

/** A project on its own sheet: what it is, the problem, what I built, what came of it, and where to look. */
export function ProjectSpread({ project, level = 3 }: { project: Project; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const { tagline, problem, built, result, stats } = showcase[project.slug];
  return (
    <li className={`sheet ${styles.spread}`} id={level === 2 ? project.slug : undefined}>
      <span className={`tape ${styles.tape}`} aria-hidden="true" />
      <PixelSprite art={stickerFor[project.slug]} scale={5} sticker className={styles.sticker} />

      <div className={styles.lead}>
        <Heading className={styles.title}>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </Heading>
        <p className={styles.tagline}>{tagline}</p>
      </div>

      <ProjectVisual project={project} />

      <dl className={styles.story}>
        <div><dt>Problem</dt><dd>{problem}</dd></div>
        <div><dt>What I built</dt><dd>{built}</dd></div>
        <div><dt>Result</dt><dd>{result}</dd></div>
      </dl>

      <ul className={styles.stats} aria-label={`${project.title} in numbers`}>
        {stats.map(({ value, label }) => (
          <li key={label}><strong>{value}</strong><span>{label}</span></li>
        ))}
      </ul>

      <div className={styles.foot}>
        <div className={styles.tools} role="group" aria-label={`${project.title} tools`}>
          {project.tools.map((tool) => <Chip key={tool}>{tool}</Chip>)}
        </div>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={styles.links}>
      <Button href={`/projects/${project.slug}`} variant="primary" size="sm" label={`Read ${project.title} case study`}>Read case study →</Button>
      <Button href={project.repository} variant="secondary" size="sm" external label={`View ${project.title} repository on GitHub`}>Code ↗</Button>
      {project.liveDemo ? (
        <Button href={project.liveDemo} variant="secondary" size="sm" external label={`Open the ${project.title} live demo`}>Live demo ↗</Button>
      ) : null}
      {project.showcaseLink ? (
        <Button href={project.showcaseLink.href} variant="secondary" size="sm" external label={`${project.title}: ${project.showcaseLink.label.replace(" ↗", "")}`}>{project.showcaseLink.label}</Button>
      ) : null}
    </div>
  );
}

/** The short form of a project, for the home page. */
export function ProjectCard({ project }: { project: Project }) {
  const { tagline, result } = showcase[project.slug];
  return (
    <li className={`sheet ${styles.card}`}>
      <span className={`tape ${styles.tape}`} aria-hidden="true" />
      <PixelSprite art={stickerFor[project.slug]} scale={4} sticker className={styles.sticker} />
      <div className={styles.lead}>
        <h4 className={styles.title}>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h4>
        <p className={styles.tagline}>{tagline}</p>
      </div>
      <p className={styles.cardResult}>{result}</p>
      <ProjectLinks project={project} />
    </li>
  );
}
