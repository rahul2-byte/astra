import { GameCard } from "@/components/projects/game-card";
import cards from "@/components/projects/game-card.module.css";
import styles from "@/components/case-study/case-study.module.css";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Six personal AI projects by Rahul Singh: market prediction, AI agent security, stock research, fine-tuning, film recommendations and document search. Each has a demo to try.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <header>
        <h1 className={styles.indexTitle}>Personal projects</h1>
        <p className={styles.indexSub}>Pick a card. Flip it for the short story, or open it to try the demo and see how it works.</p>
      </header>
      <ol className={`${cards.deck} ${styles.deck}`} aria-label="All projects">
        {projects.map((project) => <GameCard key={project.slug} project={project} level={2} />)}
      </ol>
    </main>
  );
}
