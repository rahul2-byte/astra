import { Button } from "@/components/ui";
import { ProjectRow } from "@/components/home/project-row";
import { Band } from "@/components/pixel/band";
import { projects } from "@/content/projects";
import styles from "./home.module.css";

/** 02 / Projects: one taped-on sheet per project, on green paper. */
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
      <ol className={styles.projectList} aria-label="Selected projects">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </ol>
    </Band>
  );
}
