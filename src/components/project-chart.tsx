"use client";

import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { ChartTab } from "@/content/diagrams";
import styles from "@/components/case-study/case-study.module.css";

export function ProjectChart({ title, tabs }: { title: string; tabs: ChartTab[] }) {
  const baseId = useId();
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find(({ id }) => id === active) ?? tabs[0];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const index = tabs.findIndex(({ id }) => id === active);
    const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setActive(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
    event.preventDefault();
  }

  return (
    <figure className={styles.chart}>
      <div className={styles.tabList} role="tablist" aria-label={title} onKeyDown={onKeyDown}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`${baseId}-tab-${id}`}
            type="button"
            role="tab"
            className={active === id ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            aria-selected={active === id}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab.id}`} className={styles.tabPanel} key={tab.id}>
        <p className={styles.chartHeading}>{tab.heading}</p>
        {tab.kind === "bars" ? <BarChart tab={tab} /> : null}
        {tab.kind === "units" ? <UnitChart tab={tab} /> : null}
        {tab.kind === "segments" ? <SegmentChart tab={tab} /> : null}
        <p className={styles.chartNote}>{tab.note}</p>
      </div>
    </figure>
  );
}

function BarChart({ tab }: { tab: Extract<ChartTab, { kind: "bars" }> }) {
  // Same room for every value, so all the tracks end on one line.
  const longest = Math.max(...tab.groups.flatMap(({ bars }) => bars.map(({ display }) => display.length)));
  return (
    <div className={styles.bars} style={{ "--value-w": `${longest}ch` } as CSSProperties}>
      {tab.groups.map((group, g) => (
        <div className={styles.barGroup} key={g} role="group" aria-label={group.label}>
          {group.label ? <p className={styles.barGroupLabel}>{group.label}</p> : null}
          {group.bars.map((bar) => (
            <div className={styles.barRow} key={bar.label}>
              <span className={styles.barLabel}>{bar.label}</span>
              <span className={styles.barTrack}>
                <span
                  className={bar.highlight ? `${styles.barFill} ${styles.barFillAccent}` : styles.barFill}
                  style={{ width: `${bar.value === 0 ? 0 : Math.max(0.6, (bar.value / tab.max) * 100)}%` }}
                />
              </span>
              <span className={bar.highlight ? `${styles.barValue} ${styles.barValueAccent}` : styles.barValue}>{bar.display}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function UnitChart({ tab }: { tab: Extract<ChartTab, { kind: "units" }> }) {
  return (
    <div>
      <div className={styles.units} role="img" aria-label={`${tab.filled} of ${tab.total}: ${tab.filledLabel}`}>
        {Array.from({ length: tab.total }, (_, i) => (
          <span key={i} className={i < tab.filled ? `${styles.unit} ${styles.unitOn}` : styles.unit} />
        ))}
      </div>
      <p className={styles.unitLegend}>
        <span><i className={`${styles.unit} ${styles.unitOn}`} aria-hidden="true" />{tab.filledLabel}, {tab.filled}</span>
        {tab.filled < tab.total ? <span><i className={styles.unit} aria-hidden="true" />{tab.restLabel}, {tab.total - tab.filled}</span> : null}
      </p>
    </div>
  );
}

function SegmentChart({ tab }: { tab: Extract<ChartTab, { kind: "segments" }> }) {
  const [selected, setSelected] = useState(0);
  const total = tab.segments.reduce((sum, { value }) => sum + value, 0);
  const current = tab.segments[selected];

  return (
    <div>
      <div className={styles.segments}>
        {tab.segments.map((segment, i) => (
          <button
            key={segment.label}
            type="button"
            className={styles.segment}
            style={{ flexGrow: segment.value, flexBasis: 0 }}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className={styles.segmentCount}>{segment.value}</span>
            <span className={styles.segmentLabel}>{segment.label}</span>
          </button>
        ))}
      </div>
      <p className={styles.segmentDetail} aria-live="polite"><strong>{current.label}, {current.value} of {total}.</strong> {current.detail}</p>
    </div>
  );
}
