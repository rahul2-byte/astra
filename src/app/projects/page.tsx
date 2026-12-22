import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/case-study/projects-grid";
import styles from "@/components/case-study/case-study.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Personal projects in live market prediction, AI agent security, financial research, model fine-tuning, recommendations and document search. Each one has a demo to play with.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <header>
        <h1 className={styles.indexTitle}>Personal projects</h1>
        <p className={styles.indexSub}>Pick a card. Flip it for the short story, or open it to play with a demo, walk through how it works and see the results.</p>
      </header>
      <ProjectsGrid />
    </main>
  );
}
