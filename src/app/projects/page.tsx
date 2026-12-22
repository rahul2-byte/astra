import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/case-study/projects-grid";
import styles from "@/components/case-study/case-study.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Independent projects in financial research, model fine-tuning, and recommendations, with implementation details, available evaluation, and limitations.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <header data-bg-quiet>
        <h1 className={styles.indexTitle}>Projects</h1>
        <p className={styles.indexSub}>Three case studies, each with its evaluation and its limits.</p>
      </header>
      <ProjectsGrid />
    </main>
  );
}
