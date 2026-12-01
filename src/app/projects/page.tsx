import type { Metadata } from "next";
import { portfolioProjects, type PortfolioProject } from "@/content/portfolio-projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Independent projects in financial research, LoRA fine-tuning, and movie recommendations, with evaluation methods and limitations.",
  openGraph: { title: "Projects | Rahul Singh", description: "Independent projects in financial research, LoRA fine-tuning, and movie recommendations." },
};

function ProjectWriteup({ project }: { project: PortfolioProject }) {
  const evidenceHint = `${project.slug}-table-hint`;
  return (
    <article id={project.slug} className="project-page" aria-labelledby={`${project.slug}-title`}>
      <header className="project-heading">
        <p className="project-category">{project.category}</p>
        <h2 id={`${project.slug}-title`}>{project.title}</h2>
        <p className="project-deck">{project.summary}</p>
        <div className="project-meta"><span>{project.role}</span></div>
        <ul className="tag-list project-tools" aria-label={`${project.title} tools`}>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <div className="project-actions">
          <a className="text-link text-link-primary" href={project.repository} target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>
          {project.liveDemo ? <a className="text-link" href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a> : null}
          <a className="text-link" href={project.evidenceLink} target="_blank" rel="noopener noreferrer">{project.evidenceLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <section className="case-content" aria-labelledby={`${project.slug}-why`}>
        <div className="case-copy"><h3 id={`${project.slug}-why`}>Why I built it</h3><p>{project.problem}</p></div>
      </section>
      <section className="case-content" aria-labelledby={`${project.slug}-build`}>
        <div className="case-copy"><h3 id={`${project.slug}-build`}>What I built</h3>{project.approach.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="case-content" aria-labelledby={`${project.slug}-workflow`}>
        <div className="case-copy">
          <h3 id={`${project.slug}-workflow`}>How it works</h3>
          <ol className="workflow-list">{project.workflow.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}</ol>
        </div>
      </section>
      {project.evidence ? (
        <section className="case-content" aria-labelledby={`${project.slug}-evidence`}>
          <div className="case-copy">
            <h3 id={`${project.slug}-evidence`}>Evaluation and evidence</h3>
            <p>{project.evidence.caption}</p>
            <p id={evidenceHint} className="table-hint">Scroll horizontally within this table to see every column.</p>
            <div className="evidence-table-wrap" role="region" aria-label={`${project.title} evaluation table`} aria-describedby={evidenceHint} tabIndex={0}>
              <table className="evidence-table">
                <caption className="sr-only">{project.evidence.caption}</caption>
                <thead><tr>{project.evidence.headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
                <tbody>{project.evidence.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="caveat">{project.evidence.note}</p>
          </div>
        </section>
      ) : null}
      <section className="case-content" aria-labelledby={`${project.slug}-limits`}>
        <div className="case-copy"><h3 id={`${project.slug}-limits`}>Limits</h3><p>{project.limitation}</p></div>
      </section>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <main id="main-content" className="shell projects-page">
      <header className="page-intro">
        <h1>Projects.</h1>
        <p>Three independent projects in financial research, model fine-tuning, and recommendation systems. Each write-up covers the implementation, how it was evaluated, and what the results do not show.</p>
      </header>
      <nav className="project-index" aria-label="Project sections">
        {portfolioProjects.map((project) => <a key={project.slug} href={`#${project.slug}`}>{project.title}</a>)}
      </nav>
      <div className="project-details">{portfolioProjects.map((project) => <ProjectWriteup key={project.slug} project={project} />)}</div>
    </main>
  );
}
