"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import styles from "./flow-chart.module.css";

export type FlowChartNode = { label: string; detail: string };
export type FlowChartStage = { caption?: string; nodes: FlowChartNode[] };

/** Node column width and the gap that holds the arrow between two columns; keep in sync with the CSS. */
const NODE_W = 132;
const GAP_X = 40;
/** Below this container width the chart flows top to bottom, one stage per row. */
const VERTICAL_BELOW = 520;

/** How many stage columns fit in a row of this width (1 means a vertical chain). */
function columnsFor(width: number, stageCount: number) {
  if (width < VERTICAL_BELOW) return 1;
  return Math.max(1, Math.min(stageCount, Math.floor((width + GAP_X) / (NODE_W + GAP_X))));
}

/**
 * One shared arrow-connected flow chart. Stages run in order; a stage with several nodes is a fork
 * (arrows out to each node) and the next stage merges them back. Wide containers lay stages out in
 * rows that snake: each row ends with an arrow that turns down into the next row, which flows back
 * the other way. Narrow containers become a vertical chain with down arrows. Selecting a node shows
 * its description underneath.
 */
export function FlowChart({ label, stages }: { label: string; stages: FlowChartStage[] }) {
  const detailId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(1);
  const [selected, setSelected] = useState("0-0");

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect?.width ?? 0;
      // A closed <details> reports zero width; keep the last layout until it opens.
      if (width > 0) setCols(columnsFor(width - 16, stages.length));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [stages.length]);

  const [selStage, selNode] = selected.split("-").map(Number);
  const node = stages[selStage].nodes[selNode];
  const vertical = cols === 1;
  const last = stages.length - 1;

  return (
    <div ref={rootRef} className={styles.root}>
      <ol
        className={styles.chart}
        aria-label={label}
        data-orient={vertical ? "v" : "h"}
        style={{ "--cols": cols } as CSSProperties}
      >
        {stages.map((stage, s) => {
          const row = Math.floor(s / cols);
          const pos = s % cols;
          const reversed = !vertical && row % 2 === 1;
          const column = reversed ? cols - 1 - pos : pos;
          const next = stages[s + 1];
          const turn = !vertical && pos === cols - 1 && s < last;
          const count = stage.nodes.length;

          let kind: "single" | "fork" | "merge" = "single";
          let k = 1;
          if (next && !turn) {
            if (count === 1 && next.nodes.length > 1) [kind, k] = ["fork", next.nodes.length];
            else if (count > 1 && next.nodes.length === 1) [kind, k] = ["merge", count];
          }
          const cellStyle: CSSProperties = vertical
            ? { gridRow: s + 1, gridColumn: 1 }
            : { gridRow: row + 1, gridColumn: column + 1 };

          return (
            <li
              key={s}
              className={styles.stage}
              data-lane={stage.caption ? "" : undefined}
              data-count={count}
              style={{ ...cellStyle, "--n": count } as CSSProperties}
            >
              {stage.caption ? <span className={styles.laneCap}>{stage.caption}</span> : null}
              {stage.nodes.map((n, i) => {
                const id = `${s}-${i}`;
                return (
                  <button
                    key={n.label}
                    type="button"
                    className={styles.node}
                    aria-pressed={selected === id}
                    aria-controls={detailId}
                    onClick={() => setSelected(id)}
                  >
                    <strong>{n.label}</strong>
                  </button>
                );
              })}
              {next ? (
                <span
                  className={styles.conn}
                  aria-hidden="true"
                  data-flow-connector=""
                  data-orient={vertical || turn ? "v" : "h"}
                  data-kind={kind}
                  data-turn={turn ? "" : undefined}
                  data-rev={reversed ? "" : undefined}
                  data-active={s === selStage || s + 1 === selStage ? "" : undefined}
                  style={{ "--k": k, "--i": s } as CSSProperties}
                >
                  {Array.from({ length: k }, (_, e) => (
                    <span key={e} className={styles.edge} data-flow-edge="" />
                  ))}
                  {kind === "merge" ? <span className={`${styles.edge} ${styles.out}`} data-flow-out="" /> : null}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p id={detailId} className={styles.detail} aria-live="polite">
        <strong>{node.label}</strong> {node.detail}
      </p>
    </div>
  );
}
