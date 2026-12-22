import { Button, SectionHeading } from "@/components/ui";
import { ProjectRow } from "@/components/home/project-row";
import { projects } from "@/content/projects";
import styles from "./home.module.css";

/** 02 / Projects: one row per project. */
export function ProjectsSection() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <SectionHeading
        index="02"
        title="Projects"
        id="projects-title"
        action={
          <Button href="/projects" variant="secondary" size="sm">
            Browse all projects →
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
