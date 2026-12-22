import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { GameCard } from "@/components/projects/game-card";
import { projects } from "@/content/projects";
import styles from "@/components/projects/game-card.module.css";

/** 02 / Personal projects: the whole deck of game cards, laid out on green paper. */
export function ProjectsSection() {
  return (
    <Band
      id="projects"
      index="02"
      title="Personal projects"
      paper="green"
      seed={23}
      tornBottom
      action={
        <Button href="/projects" variant="secondary" size="sm">
          Browse all projects →
        </Button>
      }
    >
      <ol className={styles.deck} aria-label="Personal projects">
        {projects.map((project) => <GameCard key={project.slug} project={project} />)}
      </ol>
    </Band>
  );
}
