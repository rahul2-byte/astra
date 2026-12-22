import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { ProjectCard, ProjectSpread } from "@/components/projects/project-spread";
import { projects } from "@/content/projects";
import styles from "@/components/projects/projects.module.css";

/** How many projects get a full spread here; the rest are cards. /projects has a spread for each. */
const FEATURED = 3;

/** 02 / Projects: the strongest work as taped-on spreads, on green paper. */
export function ProjectsSection() {
  return (
    <Band
      id="projects"
      index="02"
      title="Projects"
      paper="green"
      seed={23}
      tornBottom
      action={
        <Button href="/projects" variant="secondary" size="sm">
          Browse all projects →
        </Button>
      }
    >
      <ol className={styles.list} aria-label="Selected projects">
        {projects.slice(0, FEATURED).map((project) => (
          <ProjectSpread key={project.slug} project={project} />
        ))}
      </ol>
      <h3 className={styles.moreTitle} id="more-projects">More projects</h3>
      <ul className={styles.more} aria-labelledby="more-projects">
        {projects.slice(FEATURED).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </Band>
  );
}
