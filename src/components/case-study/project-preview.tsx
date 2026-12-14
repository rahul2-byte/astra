"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Terminal, type TerminalLine } from "@/components/ui";
import { prefersReducedMotion } from "@/components/interactive/motion";
import { useReveal } from "@/components/interactive/use-reveal";
import fx from "@/components/interactive/interactive.module.css";
import styles from "./case-study.module.css";

/**
 * Per-project hero/card preview. Every label and number comes from
 * src/content/projects.ts or the facts; no invented runs, filings, or scores.
 */

const FIN_AI_LINES: TerminalLine[] = [
  { kind: "cmd", text: "fin-ai research <NSE/BSE ticker>" },
  { kind: "step", text: "lookup_routes", status: "deterministic" },
  { kind: "step", text: "tool_exec", status: "9 tools · bounded" },
  { kind: "step", text: "python_calc", status: "python, not llm" },
  { kind: "step", text: "evidence_check", status: "fail-closed" },
  { kind: "note", text: "→ report or limited-evidence result" },
];

const FIN_AI_CARD_LINES: TerminalLine[] = [
  { kind: "cmd", text: "fin-ai research <NSE/BSE ticker>" },
  { kind: "step", text: "lookup_routes", status: "deterministic" },
  { kind: "step", text: "tool_exec", status: "9 tools · bounded" },
  { kind: "step", text: "python_calc", status: "python, not llm" },
  { kind: "step", text: "evidence_check", status: "fail-closed" },
];

const LORA_BARS = [
  { label: "Custom LoRA", value: 887042, display: "887,042", accent: true },
  { label: "Full fine-tuning", value: 124647170, display: "124,647,170", accent: false },
];

const LOG_MAX = 9; // axis spans 10^0 … 10^9

export function ProjectPreview({ slug, compact = false }: { slug: string; compact?: boolean }) {
  if (slug === "fin-ai") {
    return <Terminal title="fin-ai run" lines={compact ? FIN_AI_CARD_LINES : FIN_AI_LINES} />;
  }
  if (slug === "lora-reproduction") {
    return <LoraParams compact={compact} />;
  }
  return <RecsysSeeds compact={compact} />;
}

function LoraParams({ compact }: { compact: boolean }) {
  const { ref, run, replay } = useReveal<HTMLDivElement>();
  return (
    <div className={styles.previewPanel} ref={ref} onPointerEnter={replay}>
      <div className={styles.previewHead}>
        <span>trainable params</span>
        <span>log scale</span>
      </div>
      <div style={{ marginTop: compact ? "0.75rem" : "1.5rem" }}>
        {LORA_BARS.map((bar) => (
          <div className={styles.paramsBlock} key={bar.label}>
            <div className={styles.paramsRow}>
              <span className={styles.paramsLabel}>{bar.label}</span>
              <span className={bar.accent ? `${styles.paramsValue} ${styles.paramsValueAccent}` : styles.paramsValue}>
                {bar.display}
              </span>
            </div>
            <div className={styles.paramsTrack} role="img" aria-label={`${bar.label}: ${bar.display} trainable parameters`}>
              <span
                key={run}
                className={[styles.paramsFill, bar.accent ? styles.paramsFillAccent : "", run > 0 ? fx.grow : ""].filter(Boolean).join(" ")}
                style={{ width: `${(Math.log10(bar.value) / LOG_MAX) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      {compact ? null : (
        <div className={styles.paramsAxis} aria-hidden="true">
          <span>10⁰</span>
          <span>10³</span>
          <span>10⁶</span>
          <span>10⁹</span>
        </div>
      )}
    </div>
  );
}

const SEED_COUNT = 5;
const SEED_STEP_MS = 70;

/** Seed squares fill one by one while the panel is hovered, and empty again on leave. */
function RecsysSeeds({ compact }: { compact: boolean }) {
  const [filled, setFilled] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  const fill = () => {
    if (prefersReducedMotion()) return;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setFilled((n) => {
        if (n + 1 >= SEED_COUNT) clearInterval(timer.current);
        return Math.min(SEED_COUNT, n + 1);
      });
    }, SEED_STEP_MS);
  };
  const empty = () => {
    clearInterval(timer.current);
    setFilled(0);
  };

  return (
    <div className={styles.previewPanel} onPointerEnter={fill} onPointerLeave={empty}>
      <div className={styles.previewHead}>
        <span>seeds {filled}/{SEED_COUNT}</span>
        <Chip tone="live">live</Chip>
      </div>
      <div className={styles.seedGrid} aria-hidden="true">
        {Array.from({ length: SEED_COUNT }, (_, i) => (
          <span key={i} className={i < filled ? `${styles.seedSlot} ${fx.seedFilled}` : styles.seedSlot} />
        ))}
      </div>
      <div className={styles.seedArrow} aria-hidden="true">↓</div>
      {compact ? (
        <p className={styles.previewNote}>recommendations · illustrative</p>
      ) : (
        <>
          <ul className={styles.phList}>
            {["01", "02", "03"].map((rank, i) => (
              <li className={styles.phRow} key={rank}>
                <span className={i === 0 ? styles.phRank : `${styles.phRank} ${styles.phRankMuted}`}>{rank}</span>
                <span className={styles.phThumb} aria-hidden="true" />
                <span className={styles.phText}>illustrative</span>
              </li>
            ))}
          </ul>
          <p className={styles.previewNote}>placeholder rows · no scores shown</p>
        </>
      )}
    </div>
  );
}
