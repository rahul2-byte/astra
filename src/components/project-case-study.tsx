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
  type StatItem,
} from "@/components/ui";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { ProjectChart } from "@/components/project-chart";
import { ProjectFlowchart } from "@/components/project-flowchart";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Toc, type TocSection } from "@/components/case-study/toc";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { stickerFor } from "@/content/art";
import { diagrams } from "@/content/diagrams";
import type { Project } from "@/content/projects";
import styles from "@/components/case-study/case-study.module.css";

/** Headline stats, copied from each project's evidence table in src/content/projects.ts. */
const STATS: Record<string, StatItem[]> = {
  "fin-ai": [
    { value: "143/150", label: "terminal success", accent: true },
    { value: "45.7 s", label: "p50 latency" },
    { value: "110.3 s", label: "p95 latency" },
    { value: "9", label: "schema-defined tools" },
  ],
  "lora-reproduction": [
    { value: "99.29%", label: "fewer trainable params", accent: true },
    { value: "3.57 MB", label: "task artifact vs 498.7 MB full fine-tuning" },
    { value: "0.83–0.92 GiB", label: "peak GPU memory" },
    { value: "27", label: "runs in the study" },
  ],
  "movie-recommendation-system": [
    { value: "0.281976", label: "NDCG@10 · LightGBM", accent: true },
    { value: "4", label: "retrievers fused" },
    { value: "26.70 ms", label: "p50 latency in-process" },
    { value: "32.02 ms", label: "p50 latency over HTTP" },
  ],
};

/** Evidence-table column highlighted in green: the project's own method. */
const ACCENT_COLUMN: Record<string, number> = {
  "fin-ai": 1,
  "lora-reproduction": 1,
  "movie-recommendation-system": 3,
};

function caseStudySections(slug: string): TocSection[] {
  return [
    { id: `${slug}-why`, num: "01", label: "Why" },
    { id: `${slug}-what`, num: "02", label: "What" },
    { id: `${slug}-how`, num: "03", label: "How it fits" },
    { id: `${slug}-evidence`, num: "04", label: "Evidence" },
    { id: `${slug}-limits`, num: "05", label: "Limits" },
  ];
}

export function ProjectCaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const titleId = `${project.slug}-title`;
  const hintId = `${project.slug}-evidence-scroll-hint`;
  const visuals = diagrams[project.slug];
  const sections = caseStudySections(project.slug);
  const evidence = project.evidence;
  const accentColumn = ACCENT_COLUMN[project.slug] ?? -1;
  const evidenceRows: DataTableCell[][] | undefined = evidence?.rows.map((row) =>
    row.map((cell, index) => (index === accentColumn ? { text: cell, accent: true } : cell)),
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
              </div>
            </div>
            <PixelSprite art={stickerFor[project.slug]} scale={12} sticker className={styles.heroSticker} />
            <div className={styles.heroPreview}>
              <ProjectVisual project={project} full />
            </div>
          </header>

          <StatStrip items={STATS[project.slug] ?? []} />

          <section className={styles.section} id={sections[0].id} aria-labelledby={`${sections[0].id}-title`}>
            <SectionHeading index="01" title="Why" id={`${sections[0].id}-title`} copyLinkId={sections[0].id} />
            <p className={styles.prose}>{project.problem}</p>
          </section>

          <section className={styles.section} id={sections[1].id} aria-labelledby={`${sections[1].id}-title`}>
            <SectionHeading index="02" title="What" id={`${sections[1].id}-title`} copyLinkId={sections[1].id} />
            {project.approach.map((paragraph) => (
              <p className={styles.prose} key={paragraph}>{paragraph}</p>
            ))}
            <div style={{ marginTop: "2rem" }}>
              <KeyValueList rows={project.what} />
            </div>
          </section>

          <section className={styles.section} id={sections[2].id} aria-labelledby={`${sections[2].id}-title`}>
            <SectionHeading index="03" title="How it fits" id={`${sections[2].id}-title`} copyLinkId={sections[2].id} />
            {visuals.flows.map((flow) => (
              <ProjectFlowchart key={flow.title} flow={flow} />
            ))}
            <h3 className={styles.subTitle}>Design decisions</h3>
            <ul className={styles.decisionGrid}>
              {visuals.decisions.map((decision) => (
                <li className={styles.decisionCard} key={decision.title}>
                  <p className={styles.decisionText}>{decision.detail}</p>
                  <span className={styles.decisionTag}>{decision.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} id={sections[3].id} aria-labelledby={`${sections[3].id}-title`}>
            <SectionHeading index="04" title="Evidence" id={`${sections[3].id}-title`} copyLinkId={sections[3].id} />
            {evidence ? <p className={styles.caption}>{evidence.caption}</p> : null}
            <ProjectChart title={`${project.title} results`} tabs={visuals.tabs} />
            {evidence && evidenceRows ? (
              <>
                <p id={hintId} className="table-hint">Scroll horizontally to see every column.</p>
                <div style={{ marginTop: "1rem" }}>
                  <EvidenceTableScroll title={project.title} hintId={hintId} bare>
                    <DataTable columns={evidence.headings} rows={evidenceRows} caption={evidence.caption} />
                  </EvidenceTableScroll>
                </div>
                <p className={styles.note}>{evidence.note}</p>
              </>
            ) : null}
          </section>

          <section className={styles.section} id={sections[4].id} aria-labelledby={`${sections[4].id}-title`}>
            <SectionHeading index="05" title="Limits" id={`${sections[4].id}-title`} copyLinkId={sections[4].id} />
            <div style={{ marginTop: "1.5rem" }}>
              <Caveat>{project.limitation}</Caveat>
            </div>
          </section>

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
