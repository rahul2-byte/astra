import { Button, SectionHeading } from "@/components/ui";
import { ProjectRow } from "@/components/home/project-row";
import { projects } from "@/content/projects";
import styles from "./home.module.css";

/** 03 / Projects — one compact row per project. */
export function ProjectsSection() {
  return (
    <section id="projects" className={`${styles.section} ${styles.projectsSection}`} aria-labelledby="projects-title">
      <SectionHeading
        index="03"
        title="Projects"
        id="projects-title"
        action={
          <Button href="/projects" variant="secondary" size="sm">
            Browse all projects ↗
          </Button>
        }
      />
      <ol className={styles.projectList} aria-label="Selected projects">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </ol>
    </section>
  );
}
