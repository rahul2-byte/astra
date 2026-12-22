import type { ReactNode } from "react";
import Link from "next/link";
import {
  Button,
  Caveat,
  Chip,
  DataTable,
  Kicker,
  KeyValueList,
  SectionHeading,
  StatStrip,
  type DataTableCell,
} from "@/components/ui";
import { CodeExcerpt, DetailTables, HardParts, Receipt, Shots, Steps } from "@/components/case-study/deep-dive";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { ProjectChart } from "@/components/project-chart";
import { ProjectFlowchart } from "@/components/project-flowchart";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Toc, type TocSection } from "@/components/case-study/toc";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { stickerFor } from "@/content/art";
import { caseStudies } from "@/content/case-studies";
import { diagrams } from "@/content/diagrams";
import type { Project } from "@/content/projects";
import styles from "@/components/case-study/case-study.module.css";
import deep from "@/components/case-study/deep-dive.module.css";

const SECTIONS = {
  why: "Why",
  what: "What I built",
  how: "How it works",
  "see-it": "See it",
  evidence: "Evidence",
  "hard-parts": "Hard parts",
  limits: "Limits",
  receipts: "Receipts",
};
type SectionKey = keyof typeof SECTIONS;

function caseStudySections(slug: string, hasShots: boolean) {
  return (Object.keys(SECTIONS) as SectionKey[])
    .filter((key) => key !== "see-it" || hasShots)
    .map((key, i) => ({ key, id: `${slug}-${key}`, num: String(i + 1).padStart(2, "0"), label: SECTIONS[key] }));
}

function Section({ section, children }: { section: TocSection; children: ReactNode }) {
  const titleId = `${section.id}-title`;
  return (
    <section className={styles.section} id={section.id} aria-labelledby={titleId}>
      <SectionHeading index={section.num} title={section.label} id={titleId} copyLinkId={section.id} />
      {children}
    </section>
  );
}

export function ProjectCaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const titleId = `${project.slug}-title`;
  const hintId = `${project.slug}-evidence-scroll-hint`;
  const visuals = diagrams[project.slug];
  const study = caseStudies[project.slug];
  const origin = { repository: project.repository, commit: study.commit };
  const sections = caseStudySections(project.slug, study.shots.length > 0);
  const section = (key: SectionKey) => sections.find((item) => item.key === key)!;
  const evidence = project.evidence;
  const evidenceRows: DataTableCell[][] | undefined = evidence?.rows.map((row) =>
    row.map((cell, index) => (index === study.accentColumn ? { text: cell, accent: true } : cell)),
  );

  return (
    <article id={project.slug} className={styles.article} aria-labelledby={titleId}>
      <div className={styles.layout}>
        <Toc sections={sections} />
        <div className={styles.content}>
          <header className={styles.hero}>
            <div>
              <Kicker>{project.category}</Kicker>
              <h1 id={titleId} className={styles.heroTitle}>{project.title}</h1>
              <p className={styles.heroOne}>{project.summary}</p>
              <ul className={styles.chipRow} aria-label={`${project.title} tools`}>
                {project.tools.map((tool) => (
                  <li key={tool}>
                    <Chip>{tool}</Chip>
                  </li>
                ))}
              </ul>
              <div className={styles.heroActions}>
                <Button href={project.repository} external variant="primary">View code ↗</Button>
                <Button href={project.evidenceLink} external variant="secondary">{project.evidenceLabel}</Button>
                {project.liveDemo ? (
                  <Button href={project.liveDemo} external variant="secondary">Try live demo ↗</Button>
                ) : null}
                {project.showcaseLink ? (
                  <Button href={project.showcaseLink.href} external variant="secondary">{project.showcaseLink.label}</Button>
                ) : null}
              </div>
            </div>
            <PixelSprite art={stickerFor[project.slug]} scale={12} sticker className={styles.heroSticker} />
            <div className={styles.heroPreview}>
              <ProjectVisual project={project} full />
            </div>
          </header>

          <StatStrip items={study.stats} />

          <Section section={section("why")}>
            <p className={styles.prose}>{project.problem}</p>
            {study.background.map((paragraph) => <p className={styles.prose} key={paragraph}>{paragraph}</p>)}
          </Section>

          <Section section={section("what")}>
            {project.approach.map((paragraph) => <p className={styles.prose} key={paragraph}>{paragraph}</p>)}
            <div style={{ marginTop: "2rem" }}>
              <KeyValueList rows={project.what} />
            </div>
          </Section>

          <Section section={section("how")}>
            {visuals.flows.map((flow) => <ProjectFlowchart key={flow.title} flow={flow} />)}
            <h3 className={`${deep.blockTitle} ${styles.blockGap}`}>Step by step</h3>
            <Steps steps={study.steps} origin={origin} label={`How ${project.title} works, step by step`} />
            <CodeExcerpt excerpt={study.excerpt} origin={origin} />
            <h3 className={`${deep.blockTitle} ${styles.blockGap}`}>Design decisions</h3>
            <ul className={styles.decisionGrid}>
              {visuals.decisions.map((decision) => (
                <li className={styles.decisionCard} key={decision.title}>
                  <h4 className={styles.decisionTitle}>{decision.title}</h4>
                  <p className={styles.decisionText}>{decision.detail}</p>
                </li>
              ))}
            </ul>
          </Section>

          {study.shots.length ? (
            <Section section={section("see-it")}>
              <Shots shots={study.shots} origin={origin} />
            </Section>
          ) : null}

          <Section section={section("evidence")}>
            <ProjectChart title={`${project.title} results`} tabs={visuals.tabs} />
            {evidence && evidenceRows ? (
              <>
                <p id={hintId} className="table-hint">Scroll the tables sideways to see every column.</p>
                <div style={{ marginTop: "1rem" }}>
                  <EvidenceTableScroll title={project.title} hintId={hintId} bare>
                    <DataTable columns={evidence.headings} rows={evidenceRows} caption={evidence.caption} />
                  </EvidenceTableScroll>
                </div>
                <p className={styles.note}>{evidence.note}</p>
              </>
            ) : null}
            <DetailTables tables={study.tables} origin={origin} />
          </Section>

          <Section section={section("hard-parts")}>
            <HardParts parts={study.hardParts} origin={origin} />
          </Section>

          <Section section={section("limits")}>
            <div style={{ marginTop: "1.5rem" }}>
              <Caveat>{project.limitation}</Caveat>
            </div>
            <ul className={deep.limits}>
              {study.limits.map((limit) => <li key={limit}>{limit}</li>)}
            </ul>
          </Section>

          <Section section={section("receipts")}>
            <p className={styles.prose}>Don’t take my word for it. These are the main figures on this page, the words in the repository behind them, and the file to check.</p>
            <Receipt study={study} origin={origin} title={project.title} />
          </Section>

          <NextProjectLink project={nextProject} />
        </div>
      </div>
    </article>
  );
}

function NextProjectLink({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={styles.nextLink} aria-label={`Next project: ${project.title}`}>
      <span className={styles.nextLabel}>next project</span>
      <span className={styles.nextTitle}>
        {project.title} <span className={styles.nextArrow} aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
