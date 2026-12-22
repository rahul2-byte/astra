import { Fragment } from "react";
import Image from "next/image";
import { DataTable, type DataTableCell } from "@/components/ui";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import type { CaseStudy, DetailTable, Excerpt, Shot, SourcePath } from "@/content/case-studies";
import { CopyCommandsButton } from "./copy-commands-button";
import styles from "./deep-dive.module.css";

/** Where the files live: the repository at one fixed commit. A private repository has no address to link to. */
export type Origin = { repository?: string; commit: string };

/** "src/lora.py#L78-L82" reads as "src/lora.py, lines 78–82". */
export function sourceLabel(source: SourcePath) {
  const [path, lines] = source.split("#");
  return lines ? `${path}, lines ${lines.replaceAll("L", "").replace("-", "–")}` : path;
}

/** The same label, allowed to break after a slash and nowhere worse. */
const breakable = (label: string) => label.split("/").map((part, i) => <Fragment key={i}>{i ? <>/<wbr /></> : null}{part}</Fragment>);

export function SourceLink({ source, origin, prefix = "Source: " }: { source: SourcePath; origin: Origin; prefix?: string }) {
  if (!origin.repository) return <span className={styles.file}><span className="sr-only">{prefix}</span>{breakable(sourceLabel(source))}</span>;
  return (
    <a className={styles.source} href={`${origin.repository}/blob/${origin.commit}/${source}`} target="_blank" rel="noopener noreferrer">
      <span className="sr-only">{prefix}</span>
      {breakable(sourceLabel(source))}<span aria-hidden="true">{"\u00a0"}↗</span>
    </a>
  );
}

function Transcript({ text, label }: { text: string; label: string }) {
  // Focusable so the keyboard can scroll it sideways.
  return <pre className={styles.code} role="region" aria-label={label} tabIndex={0}><code>{text}</code></pre>;
}

/** Drops the indentation every line shares, so a piece cut from inside a class starts at the margin. */
function dedent(code: string) {
  const lines = code.split("\n");
  const shared = Math.min(...lines.filter((line) => line.trim()).map((line) => line.length - line.trimStart().length));
  return lines.map((line) => line.slice(shared)).join("\n");
}

export function CodeExcerpt({ excerpt, origin }: { excerpt: Excerpt; origin: Origin }) {
  return (
    <figure className={styles.excerpt}>
      <figcaption>
        <strong>{excerpt.title}</strong>
        <span>{excerpt.note}</span>
      </figcaption>
      <Transcript text={dedent(excerpt.code)} label={`Code: ${excerpt.title}`} />
      <SourceLink source={excerpt.source} origin={origin} />
    </figure>
  );
}

export function Shots({ shots, origin }: { shots: Shot[]; origin: Origin }) {
  return (
    <ul className={styles.shots}>
      {shots.map((shot) => (
        <li key={shot.caption} data-kind={shot.kind} className={shot.kind === "terminal" || shot.wide ? styles.wide : undefined}>
          <figure>
            {shot.kind === "terminal" ? (
              <>
                <p className={styles.shotTitle}>{shot.title}</p>
                <Transcript text={shot.text} label={`Terminal output: ${shot.title}`} />
              </>
            ) : (
              <span className={styles.photo}><span className="tape" aria-hidden="true" /><Image
                className={styles.image}
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes={shot.wide ? "(max-width: 1023px) 90vw, 1000px" : "(max-width: 767px) 90vw, 640px"}
              /></span>
            )}
            <figcaption>{shot.caption}</figcaption>
            {shot.kind === "terminal" ? <SourceLink source={shot.source} origin={origin} /> : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function DetailTables({ tables, origin }: { tables: DetailTable[]; origin: Origin }) {
  return tables.map((table) => {
    const rows: DataTableCell[][] = table.rows.map((row) =>
      row.map((cell, i) => (i === table.accentColumn ? { text: cell, accent: true } : cell)),
    );
    return (
      <div className={styles.detail} key={table.title}>
        <h3 className={styles.blockTitle}>{table.title}</h3>
        <EvidenceTableScroll title={table.title} bare>
          <DataTable columns={table.headings} rows={rows} caption={table.caption} />
        </EvidenceTableScroll>
        <p className={styles.tableNote}>{table.note}</p>
        <SourceLink source={table.source} origin={origin} />
      </div>
    );
  });
}

/** A till receipt for the page: each claim, the words in the repository behind it, and the file. */
export function Receipt({ study, origin, title }: { study: CaseStudy; origin: Origin; title: string }) {
  const files = new Set(study.receipts.map(({ source }) => source)).size;
  return (
    <div className={styles.checkIt}>
      <div className={styles.receiptShadow}>
        <div className={styles.receipt}>
          <p className={styles.receiptHead}>{title}</p>
          <ol aria-label={`${title}: claims and their sources`}>
            {study.receipts.map(({ claim, quote, source }) => (
              <li key={claim}>
                <strong>{claim}</strong>
                <q>{quote}</q>
                <SourceLink source={source} origin={origin} />
              </li>
            ))}
          </ol>
          <p className={styles.receiptTotal}>
            <span>{study.receipts.length} claims, {files} files</span>
            {origin.repository
              ? <a href={`${origin.repository}/tree/${origin.commit}`} target="_blank" rel="noopener noreferrer">commit {origin.commit.slice(0, 7)} <span aria-hidden="true">↗</span></a>
              : <span>commit {origin.commit.slice(0, 7)}</span>}
          </p>
        </div>
      </div>
      {study.run ? (
        <div className={styles.run}>
          <h3 className={styles.blockTitle}>Run it yourself</h3>
          <p>{study.run.note}</p>
          <Transcript text={study.run.commands} label="Commands to run the project" />
          <div className={styles.runFoot}>
            <CopyCommandsButton commands={study.run.commands} />
            <SourceLink source={study.run.source} origin={origin} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
