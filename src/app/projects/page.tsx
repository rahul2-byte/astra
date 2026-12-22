import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/case-study/projects-grid";
import styles from "@/components/case-study/case-study.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Independent projects in AI agent security, financial research, model fine-tuning, recommendations and document search, with how they work, how they were tested and where they fall short.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <header>
        <h1 className={styles.indexTitle}>Projects</h1>
        <p className={styles.indexSub}>Five case studies. Each one shows how it works, how it was tested, what went wrong, and the file behind every main number.</p>
      </header>
      <ProjectsGrid />
    </main>
  );
}
