import Image from "next/image";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import type { Project } from "@/content/projects";
import { showcase } from "@/content/showcase";
import styles from "./projects.module.css";

/** 1,000 squares for RoBERTa's 124,647,170 parameters; LoRA trains 887,042 of them, which is 7 squares. */
const LORA = { columns: 40, rows: 25, trained: 7 };

function ParameterGrid() {
  const { columns, rows, trained } = LORA;
  const cell = (i: number) => `M${(i % columns) * 5} ${Math.floor(i / columns) * 5}h4v4h-4z`;
  const total = columns * rows;
  // The trained squares sit together near the middle so they can be found.
  const first = Math.floor(rows / 2) * columns + Math.floor((columns - trained) / 2);
  const isTrained = (i: number) => i >= first && i < first + trained;
  const all = Array.from({ length: total }, (_, i) => i);
  return (
    <svg className={styles.params} viewBox={`0 0 ${columns * 5 - 1} ${rows * 5 - 1}`} shapeRendering="crispEdges" role="img" aria-label="1,000 squares standing for all of the model’s parameters. 7 of them are green: the part LoRA trains.">
      <path className={styles.frozen} d={all.filter((i) => !isTrained(i)).map(cell).join("")} />
      <path className={styles.trained} d={all.filter(isTrained).map(cell).join("")} />
    </svg>
  );
}

function Dots({ columns, rows, accent = false }: { columns: number; rows: number; accent?: boolean }) {
  const d = Array.from({ length: columns * rows }, (_, i) => `M${(i % columns) * 5} ${Math.floor(i / columns) * 5}h4v4h-4z`).join("");
  return (
    <svg width={(columns * 5 - 1) * 2.4} height={(rows * 5 - 1) * 2.4} viewBox={`0 0 ${columns * 5 - 1} ${rows * 5 - 1}`} shapeRendering="crispEdges" aria-hidden="true">
      <path className={accent ? styles.trained : styles.frozen} d={d} />
    </svg>
  );
}

function Funnel() {
  return (
    <ol className={styles.funnel} aria-label="How a request becomes a list of films">
      <li>
        <Dots columns={11} rows={14} />
        <strong>86,007</strong>
        <span>films in the catalog</span>
      </li>
      <li>
        <Dots columns={6} rows={8} />
        <strong>up to 300</strong>
        <span>picked by four models</span>
      </li>
      <li>
        <Dots columns={1} rows={5} accent />
        <strong>your list</strong>
        <span>ranked by LightGBM</span>
      </li>
    </ol>
  );
}

/** Benchmark results per approach, from results/results.md: 11 malicious updates, how many each one caught. */
const BUGS = { total: 11, rows: [["Tripline", 10], ["mcp-behave", 8], ["Description pinning", 1]] as const };

function BugBoard() {
  return (
    <ul className={styles.bugs} aria-label="Malicious updates caught by each approach">
      {BUGS.rows.map(([name, caught]) => (
        <li key={name}>
          <span className={styles.bugName}>{name}</span>
          <strong>{caught} / {BUGS.total}</strong>
          <span className={styles.bugRow} aria-hidden="true">
            {Array.from({ length: BUGS.total }, (_, i) => (
              <span key={i} data-caught={i < caught || undefined}><PixelSprite art="bug" scale={2} /></span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One picture per project: the real interface, the real proportion, or the real results. `full` is the case-study version. */
export function ProjectVisual({ project, full = false }: { project: Project; full?: boolean }) {
  return (
    <figure className={styles.visual}>
      <Picture slug={project.slug} full={full} />
      <figcaption className={styles.visualCaption}>{showcase[project.slug].visualCaption}</figcaption>
    </figure>
  );
}

function Picture({ slug, full }: { slug: string; full: boolean }) {
  switch (slug) {
    case "fin-ai":
      return (
        <div className={`${styles.frame} ${full ? styles.screenWide : styles.screen}`}>
          {full ? (
            <Image
              src="/images/projects/fin-ai-report.png"
              alt="A FIN-AI report in the terminal: price card, summary, key figures with numbered sources, and technical signals."
              width={1344}
              height={576}
              sizes="(max-width: 639px) 180vw, 620px"
              preload
            />
          ) : (
            <Image
              src="/images/projects/fin-ai-figures.png"
              alt="Key figures from a FIN-AI report, each with a date and a numbered source, above technical signals such as RSI and moving averages."
              width={752}
              height={366}
              sizes="(max-width: 999px) 88vw, 520px"
            />
          )}
        </div>
      );
    case "document-qa-chatbot":
      return (
        <div className={`${styles.frame} ${styles.page}`}>
          <Image
            src="/images/projects/doc-qa-answer.png"
            alt="An answer listing functions of the NIST Cybersecurity Framework. Each point ends in a numbered citation, and a sources row lists NIST.CSWP.29.pdf pages 31, 20 and 10."
            width={760}
            height={350}
            sizes="(max-width: 999px) 88vw, 620px"
            preload={full}
          />
        </div>
      );
    case "tripline":
      return <div className={styles.frame}><BugBoard /></div>;
    case "lora-reproduction":
      return <div className={styles.frame}><ParameterGrid /></div>;
    default:
      return <div className={styles.frame}><Funnel /></div>;
  }
}
