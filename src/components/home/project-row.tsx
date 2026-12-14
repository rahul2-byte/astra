"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Chip, Terminal } from "@/components/ui";
import type { TerminalLine } from "@/components/ui";
import type { Project } from "@/content/projects";
import { useReveal } from "@/components/interactive/use-reveal";
import { spotlightMove } from "@/components/interactive/spotlight";
import { rowState } from "@/components/interactive/skill-links";
import { useActiveSkill } from "@/components/interactive/skill-store";
import fx from "@/components/interactive/interactive.module.css";
import styles from "./home.module.css";

/** Headline metric per project, copied from each project's evidence table in projects.ts. */
const keyMetric: Record<string, { value: string; label: string }> = {
  "fin-ai": { value: "143/150", label: "terminal success" },
  "lora-reproduction": { value: "99.29%", label: "fewer trainable params" },
  "movie-recommendation-system": { value: "0.281976", label: "NDCG@10" },
};

const finAiLines: TerminalLine[] = [
  { kind: "cmd", text: "fin-ai research <NSE/BSE ticker>" },
  { kind: "step", text: "lookup_routes" },
  { kind: "step", text: "tool_exec" },
  { kind: "step", text: "python_calc" },
  { kind: "step", text: "evidence_check" },
];

/** Log-scale bar pair from the LoRA evidence row: trainable parameters, custom LoRA vs full fine-tuning. */
function LoraBars({ project }: { project: Project }) {
  const { ref, run, replay } = useReveal<HTMLDivElement>();
  const row = project.evidence?.rows.find(([measure]) => measure === "Trainable parameters");
  if (!row) return null;
  const lora = Number(row[1].replace(/[^\d]/g, ""));
  const full = Number(row[2].replace(/[^\d]/g, ""));
  if (!(lora > 0) || !(full > lora)) return null;
  const max = Math.log10(full);
  const grow = run > 0 ? fx.grow : "";
  return (
    <div className={styles.previewBox} aria-hidden="true" ref={ref} onPointerEnter={replay}>
      <div className={styles.barPair}>
        <div className={styles.barRow}>
          <span className={styles.barLabel}>full</span>
          <span className={styles.barTrack}>
            <span key={run} className={`${styles.barFill} ${grow}`} style={{ width: "100%" }} />
          </span>
          <span className={styles.barValue}>{row[2]}</span>
        </div>
        <div className={styles.barRow}>
          <span className={styles.barLabel}>LoRA</span>
          <span className={styles.barTrack}>
            <span key={run} className={`${styles.barFill} ${styles.barFillAccent} ${grow}`} style={{ width: `${(Math.log10(lora) / max) * 100}%` }} />
          </span>
          <span className={styles.barValue}>{row[1]}</span>
        </div>
      </div>
      <span className={styles.previewCaption}>trainable params · log scale</span>
    </div>
  );
}

/** Five seed squares for the recommender: up to five films seed the list. */
function seedSquares() {
  return (
    <div className={styles.previewBox} aria-hidden="true">
      <div className={`${styles.seedSquares} ${fx.seedCascade}`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={i === 0 ? styles.seedOn : undefined} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
      <span className={styles.previewCaption}>up to 5 seed films</span>
    </div>
  );
}

function preview(project: Project) {
  if (project.slug === "fin-ai") return <Terminal title="fin-ai" lines={finAiLines} replay={false} />;
  if (project.slug === "lora-reproduction") return <LoraBars project={project} />;
  return seedSquares();
}

/** One compact project row; the whole row links to the case study. */
export function ProjectRow({ project }: { project: Project }) {
  const metric = keyMetric[project.slug] ?? project.headline[0];
  const skill = rowState(useActiveSkill(), project.slug);
  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        className={`${styles.projectRow} ${fx.spotlight} ${fx.row} ${fx.seedHost}`}
        data-skill={skill}
        data-project-slug={project.slug}
        onPointerMove={spotlightMove}
        aria-label={`${project.title} — case study`}
      >
        <div className={styles.projectPreview}>{preview(project)}</div>
        <div className={styles.projectBody}>
          <div className={styles.projectTitleRow}>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            {project.liveDemo ? <Chip tone="live">live demo</Chip> : null}
          </div>
          <p className={styles.projectSummary}>{project.summary}</p>
          <div className={styles.chipRow} aria-label={`${project.title} tools`}>
            {project.tools.map((tool) => (
              <Chip key={tool}>{tool}</Chip>
            ))}
          </div>
        </div>
        <div className={styles.projectMetric}>
          <div>
            <span className={styles.metricValue}>{metric.value}</span>
            <span className={styles.metricLabel}>{metric.label}</span>
          </div>
          <span className={styles.metricArrow} aria-hidden="true">
            →
          </span>
        </div>
      </Link>
    </li>
  );
}
