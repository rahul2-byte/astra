import Image from "next/image";
import type { Project } from "@/content/projects";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { ProjectChart } from "@/components/project-chart";
import { ProjectFlowchart } from "@/components/project-flowchart";
import { SectionHead } from "@/components/section-head";
import { diagrams } from "@/content/diagrams";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;
  const evidenceHintId = `${project.slug}-evidence-scroll-hint`;
  const visuals = diagrams[project.slug];

  return (
    <article id={project.slug} className="project-page" aria-labelledby={titleId}>
      <header className="cs-hero">
        <p className="kicker">{project.category}</p>
        <h1 id={titleId} className="cs-title">{project.title}</h1>
        <div className="cs-grid">
          <div>
            <p className="one">{project.summary}</p>
            <ul className="tags" aria-label={`${project.title} tools`}>
              {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <div className="cs-actions">
              <a className="pill pill-green" href={project.repository} target="_blank" rel="noopener noreferrer">View code</a>
              <a className="pill pill-dark" href={project.evidenceLink} target="_blank" rel="noopener noreferrer">{project.evidenceLabel}</a>
              {project.liveDemo ? <a className="pill pill-light" href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo</a> : null}
            </div>
          </div>
          <div className="cs-art" aria-hidden="true"><span className="chip">{project.role}</span><b>{project.artWord}</b></div>
        </div>
      </header>

      <div className="column">
        <section className="sec tight" aria-labelledby={`${project.slug}-context-title`}>
          <SectionHead id={`${project.slug}-context-title`} number="01" title="Why I built it" />
          <div className="row single"><h3>Motivation</h3><p>{project.problem}</p></div>
        </section>

        <section className="sec tight" aria-labelledby={`${project.slug}-build-title`}>
          <SectionHead id={`${project.slug}-build-title`} number="02" title="What I built" />
          {project.approach.map((paragraph, index) => (
            <div className="row single" key={paragraph}><h3>{`Part ${index + 1}`}</h3><p>{paragraph}</p></div>
          ))}
          {visuals ? (
            <div className="subsection">
              <h3 className="sub-title">How it fits together</h3>
              {visuals.flows.map((flow) => <ProjectFlowchart key={flow.title} flow={flow} />)}
              <h3 className="sub-title">Design decisions</h3>
              <ul className="decision-list">
                {visuals.decisions.map(({ title, detail }) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}
              </ul>
            </div>
          ) : null}
        </section>

        <section className="sec tight" aria-labelledby={`${project.slug}-workflow-title`}>
          <SectionHead id={`${project.slug}-workflow-title`} number="03" title="How it works" />
          <ol className="pipe">
            {project.workflow.map((step, index) => (
              <li key={step.title}>
                <span className="node" aria-hidden="true">{index + 1}</span>
                <strong>{step.title}</strong>
                <span className="step-detail">{step.detail}</span>
                {index < project.workflow.length - 1 ? (
                  <>
                    <svg className="seg seg-h" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                      <line x1="0" y1="1" x2="100" y2="1" /><line className="pulse" pathLength={100} x1="0" y1="1" x2="100" y2="1" style={{ animationDelay: `${-index}s` }} />
                    </svg>
                    <svg className="seg seg-v" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                      <line x1="1" y1="0" x2="1" y2="100" /><line className="pulse" pathLength={100} x1="1" y1="0" x2="1" y2="100" style={{ animationDelay: `${-index}s` }} />
                    </svg>
                  </>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        {project.evidence ? (
          <section className="sec tight" aria-labelledby={`${project.slug}-evidence-title`}>
            <SectionHead id={`${project.slug}-evidence-title`} number="04" title="Evaluation and evidence" />
            <p className="evidence-caption">{project.evidence.caption}</p>
            {visuals ? <ProjectChart title={`${project.title} results`} tabs={visuals.tabs} /> : null}
            {project.resultFigure ? (
              <figure className="project-figure">
                <Image
                  src={project.resultFigure.src}
                  alt={project.resultFigure.alt}
                  width={project.resultFigure.width}
                  height={project.resultFigure.height}
                  sizes="(max-width: 48rem) calc(100vw - 2rem), 67rem"
                />
                <figcaption>{project.resultFigure.caption}</figcaption>
              </figure>
            ) : null}
            <p id={evidenceHintId} className="table-hint">Scroll horizontally to see every column.</p>
            <EvidenceTableScroll title={project.title} hintId={evidenceHintId}>
              <table className="evidence-table">
                <caption className="sr-only">{project.evidence.caption}</caption>
                <thead><tr>{project.evidence.headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
                <tbody>{project.evidence.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </EvidenceTableScroll>
            <p className="caveat">{project.evidence.note}</p>
          </section>
        ) : (
          <section className="sec tight" aria-labelledby={`${project.slug}-evidence-title`}>
            <SectionHead id={`${project.slug}-evidence-title`} number="04" title="What the repo shows" />
            <p className="caveat">There is no published evaluation of financial-answer accuracy or investment performance. The repository shows how the workflow works, not whether its conclusions are right.</p>
          </section>
        )}

        <section className="sec tight" aria-labelledby={`${project.slug}-scope-title`}>
          <SectionHead id={`${project.slug}-scope-title`} number="05" title="Limits" />
          <p className="limits-box">{project.limitation}</p>
        </section>
      </div>
    </article>
  );
}
