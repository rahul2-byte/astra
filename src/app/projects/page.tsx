import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Independent projects in financial research, model fine-tuning, and recommendations, with implementation details, available evaluation, and limitations.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="projects-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><span aria-current="page">projects</span></nav>
      <header className="cs-hero page-intro">
        <p className="kicker">Independent projects</p>
        <h1 className="cs-title">Projects</h1>
        <p className="lede">Projects in financial research, model fine-tuning, and recommendation systems. Each write-up covers the implementation, available evidence, and known limitations.</p>
      </header>
      <div className="column">
        <div className="rule" aria-hidden="true" />
        <ol className="cards index-cards" aria-label="All projects">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} level={2} linkTitle />)}
        </ol>
      </div>
    </main>
  );
}
