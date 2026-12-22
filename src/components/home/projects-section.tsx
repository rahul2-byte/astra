import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { ProjectSpread } from "@/components/projects/project-spread";
import { projects } from "@/content/projects";
import styles from "@/components/projects/projects.module.css";

/** 02 / Projects: one taped-on spread per project, on green paper. */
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
        {projects.map((project) => (
          <ProjectSpread key={project.slug} project={project} />
        ))}
      </ol>
    </Band>
  );
}
