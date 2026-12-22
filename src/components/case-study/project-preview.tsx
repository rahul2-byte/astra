"use client";

import { Terminal, type TerminalLine } from "@/components/ui";
import { useReveal } from "@/components/interactive/use-reveal";
import fx from "@/components/interactive/interactive.module.css";
import { barPreview, type BarPreview } from "@/content/previews";
import type { Project } from "@/content/projects";
import styles from "./case-study.module.css";

/**
 * Per-project hero/card preview. Every label and number comes from
 * src/content/projects.ts; no invented runs, filings, or scores.
 */

const FIN_AI_LINES: TerminalLine[] = [
  { kind: "cmd", text: "fin-ai research <ticker>" },
  { kind: "step", text: "lookup_routes", status: "deterministic" },
  { kind: "step", text: "tool_exec", status: "9 tools · bounded" },
  { kind: "step", text: "python_calc", status: "python, not llm" },
  { kind: "step", text: "evidence_check", status: "fail-closed" },
];
const FIN_AI_OUTCOME: TerminalLine = { kind: "note", text: "→ report or limited-evidence result" };

export function ProjectPreview({ project, compact = false }: { project: Project; compact?: boolean }) {
  const bars = barPreview(project);
  if (bars) return <Bars preview={bars} />;
  return <Terminal title="fin-ai run" lines={compact ? FIN_AI_LINES : [...FIN_AI_LINES, FIN_AI_OUTCOME]} />;
}

function Bars({ preview }: { preview: BarPreview }) {
  const { ref, run, replay } = useReveal<HTMLDivElement>();
  const max = Math.max(...preview.bars.map(({ value }) => value));
  return (
    <div className={styles.previewPanel} ref={ref} onPointerEnter={replay}>
      <div className={styles.previewHead}>
        <span>{preview.title}</span>
        <span>{preview.note}</span>
      </div>
      <ul className={styles.previewBars} aria-label={preview.title}>
        {preview.bars.map((bar) => (
          <li key={bar.label}>
            <div className={styles.paramsRow}>
              <span className={styles.paramsLabel}>{bar.label}</span>
              <span className={bar.accent ? `${styles.paramsValue} ${styles.paramsValueAccent}` : styles.paramsValue}>{bar.display}</span>
            </div>
            <div className={styles.paramsTrack}>
              <span
                key={run}
                className={[styles.paramsFill, bar.accent ? styles.paramsFillAccent : "", run > 0 ? fx.grow : ""].filter(Boolean).join(" ")}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
