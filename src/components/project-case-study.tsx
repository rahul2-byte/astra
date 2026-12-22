import type { CSSProperties } from "react";
import Link from "next/link";
import { Button, Chip, DataTable, type DataTableCell } from "@/components/ui";
import { CodeExcerpt, DetailTables, Receipt, Shots, SourceLink } from "@/components/case-study/deep-dive";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { CountUp } from "@/components/interactive/count-up";
import { Band } from "@/components/pixel/band";
import { DraggableSticker } from "@/components/pixel/draggable-sticker";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { robot } from "@/components/pixel/sprites";
import { demos } from "@/components/play";
import { ProjectChart } from "@/components/project-chart";
import { Scene } from "@/components/projects/scene";
import { QuestMap } from "@/components/quest-map";
import { cardColor, stickerFor } from "@/content/art";
import { caseStudies } from "@/content/case-studies";
import { diagrams } from "@/content/diagrams";
import type { Project } from "@/content/projects";
import { showcase } from "@/content/showcase";
import home from "@/components/home/home.module.css";
import caseStudy from "@/components/case-study/case-study.module.css";
import deep from "@/components/case-study/deep-dive.module.css";
import styles from "@/components/case-study/project-page.module.css";

/** One project, told on the same torn sheets of paper as the home page. */
export function ProjectCaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const { slug, title, evidence } = project;
  const study = caseStudies[slug];
  const { tabs, decisions } = diagrams[slug];
  const { tagline, result } = showcase[slug];
  const { Demo, title: demoTitle, note, source } = demos[slug];
  const origin = { repository: project.repository, commit: study.commit };
  const hintId = `${slug}-evidence-scroll-hint`;
  // Tables of four or more columns scroll sideways on a phone; smaller ones wrap.
  const wide = [evidence, ...study.tables].some((table) => (table?.headings.length ?? 0) > 3);
  const evidenceRows: DataTableCell[][] | undefined = evidence?.rows.map((row) =>
    row.map((cell, i) => (i === study.accentColumn ? { text: cell, accent: true } : cell)),
  );

  return (
    <article id={slug} aria-labelledby={`${slug}-title`} style={{ "--card": cardColor[slug] } as CSSProperties}>
      <header className={styles.hero}>
        <div className={styles.heroMain}>
          <div className={styles.heroText}>
            <h1 id={`${slug}-title`} className={styles.title} data-long={title.length > 18 || undefined}><span className={home.marker}>{title}</span></h1>
            <p className={styles.tagline}>{tagline}</p>
            <p className={styles.summary}>{project.summary}</p>
            <div className={styles.actions}>
              <Button href={`#${slug}-play`} variant="primary">Try it ↓</Button>
              {project.repository ? <Button href={project.repository} external variant="secondary">View code ↗</Button> : null}
              {project.liveDemo ? <Button href={project.liveDemo} external variant="secondary">Live demo ↗</Button> : null}
              {project.showcaseLink ? <Button href={project.showcaseLink.href} external variant="secondary">{project.showcaseLink.label}</Button> : null}
            </div>
            <ul className={styles.tools} aria-label={`${title} tools`}>
              {project.tools.map((tool) => <li key={tool}><Chip>{tool}</Chip></li>)}
            </ul>
          </div>
          <div className={styles.poster} data-live>
            <div className={styles.posterScreen}><Scene slug={slug} /></div>
            <p className={styles.posterFoot}><span>No. {project.number}</span><span>{project.group}</span></p>
            <DraggableSticker art={stickerFor[slug]} scale={6} className={styles.sticker} />
          </div>
        </div>
        <ul className={home.notes} aria-label={`${title} in numbers`}>
          {study.stats.map(({ value, label }) => (
            <li key={label} data-sheet>
              <span className="tape" aria-hidden="true" />
              <CountUp value={value} className={home.noteValue} />
              <span className={home.noteLabel}>{label}</span>
            </li>
          ))}
        </ul>
      </header>

      <Band id={`${slug}-story`} index="01" title="The story" paper="white" seed={11}>
        <div className={styles.comic}>
          <section className={styles.panel} aria-labelledby={`${slug}-problem`}>
            <PixelSprite art={robot("unsure")} scale={5} className={styles.panelArt} />
            <h3 id={`${slug}-problem`} className={styles.panelTitle}>The problem</h3>
            <p>{project.problem}</p>
            {study.background.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className={styles.panel} aria-labelledby={`${slug}-built`}>
            <PixelSprite art={robot("idle")} scale={5} className={styles.panelArt} />
            <h3 id={`${slug}-built`} className={styles.panelTitle}>What I built</h3>
            {project.approach.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className={`${styles.panel} ${styles.ending}`} aria-labelledby={`${slug}-result`}>
            <PixelSprite art={robot("happy")} scale={5} className={styles.panelArt} />
            <h3 id={`${slug}-result`} className={styles.panelTitle}>The result</h3>
            <p>{result}</p>
          </section>
        </div>
        {study.shots.length ? <Shots shots={study.shots} origin={origin} /> : null}
      </Band>

      <Band id={`${slug}-play`} index="02" title="Try it" paper="green" seed={31} tornBottom>
        <div className={styles.play}>
          <div className={styles.playText}>
            <h3 className={styles.playTitle}>{demoTitle}</h3>
            <p>{note}</p>
            <SourceLink source={source} origin={origin} />
          </div>
          <Demo />
        </div>
      </Band>

      <Band id={`${slug}-map`} index="03" title="How it works" paper="pad">
        <QuestMap
          label={`How ${title} works, step by step`}
          stops={study.steps.map((step) => ({ title: step.title, icon: step.icon, text: step.text, source: <SourceLink source={step.source} origin={origin} /> }))}
        />
        <h3 className={styles.subhead}>Choices I made</h3>
        <ul className={styles.choices}>
          {decisions.map((decision) => (
            <li key={decision.title}>
              <h4>{decision.title}</h4>
              <p>{decision.detail}</p>
            </li>
          ))}
        </ul>
        {study.excerpt ? <div className={`sheet ${styles.code}`}><span className={`tape ${styles.tape}`} aria-hidden="true" /><CodeExcerpt excerpt={study.excerpt} origin={origin} /></div> : null}
      </Band>

      <Band id={`${slug}-results`} index="04" title="Results" paper="white" seed={47}>
        <ProjectChart title={`${title} results`} tabs={tabs} />
        {evidence && evidenceRows ? (
          <>
            {wide ? <p id={hintId} className="table-hint">Scroll the wide tables sideways to see every column.</p> : null}
            <div className={styles.table}>
              <EvidenceTableScroll title={title} hintId={wide ? hintId : undefined} bare>
                <DataTable columns={evidence.headings} rows={evidenceRows} caption={evidence.caption} />
              </EvidenceTableScroll>
            </div>
            <p className={caseStudy.note}>{evidence.note}</p>
          </>
        ) : null}
        <div className={styles.tables}><DetailTables tables={study.tables} origin={origin} /></div>
      </Band>

      <Band id={`${slug}-receipts`} index="05" title="Receipts" paper="last" seed={63}>
        <div className={styles.last}>
          <p className={deep.receiptIntro}>
            {project.repository
              ? "The main figures on this page, the words in the repository behind them, and the file to check."
              : "The main figures on this page, with the words and the file in the project behind them. The repository is private for now."}
          </p>
          <Receipt study={study} origin={origin} title={title} />
          <NextProjectLink project={nextProject} />
        </div>
      </Band>
    </article>
  );
}

function NextProjectLink({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={styles.next} style={{ "--card": cardColor[project.slug] } as CSSProperties} aria-label={`Next project: ${project.title}`} data-card>
      <span className={styles.nextScreen}><Scene slug={project.slug} /></span>
      <span className={styles.nextText}>
        <span>Next project</span>
        <strong>{project.title}{"\u00a0"}<span aria-hidden="true">→</span></strong>
        <span>{showcase[project.slug].tagline}</span>
      </span>
    </Link>
  );
}
