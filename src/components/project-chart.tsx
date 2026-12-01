"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { ChartTab } from "@/content/diagrams";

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
    <figure className="chart">
      <div className="chart-tabs" role="tablist" aria-label={title} onKeyDown={onKeyDown}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`${baseId}-tab-${id}`}
            type="button"
            role="tab"
            className="chart-tab"
            aria-selected={active === id}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab.id}`} className="chart-panel" key={tab.id}>
        <p className="chart-heading">{tab.heading}</p>
        {tab.kind === "bars" ? <BarChart tab={tab} /> : null}
        {tab.kind === "units" ? <UnitChart tab={tab} /> : null}
        {tab.kind === "segments" ? <SegmentChart tab={tab} /> : null}
        <p className="chart-note">{tab.note}</p>
      </div>
    </figure>
  );
}

function BarChart({ tab }: { tab: Extract<ChartTab, { kind: "bars" }> }) {
  return (
    <div className="bars">
      {tab.groups.map((group, g) => (
        <div className="bar-group" key={g} role="group" aria-label={group.label}>
          {group.label ? <p className="bar-group-label">{group.label}</p> : null}
          {group.bars.map((bar) => (
            <div className="bar-row" key={bar.label}>
              <span className="bar-label">{bar.label}</span>
              <span className="bar-track">
                <span
                  className={`bar-fill${bar.highlight ? " bar-fill-accent" : ""}`}
                  style={{ width: `${Math.max(0.6, (bar.value / tab.max) * 100)}%` }}
                />
              </span>
              <span className="bar-value">{bar.display}</span>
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
      <div className="units" role="img" aria-label={`${tab.filled} of ${tab.total}: ${tab.filledLabel}`}>
        {Array.from({ length: tab.total }, (_, i) => (
          <span key={i} className={`unit${i < tab.filled ? " unit-on" : ""}`} style={{ animationDelay: `${Math.min(i, 150) * 4}ms` }} />
        ))}
      </div>
      <p className="unit-legend">
        <span><i className="unit unit-on" />{tab.filledLabel}, {tab.filled}</span>
        <span><i className="unit" />{tab.restLabel}, {tab.total - tab.filled}</span>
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
      <div className="segments">
        {tab.segments.map((segment, i) => (
          <button
            key={segment.label}
            type="button"
            className="segment"
            style={{ flexGrow: segment.value, flexBasis: 0 }}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className="segment-count">{segment.value}</span>
            <span className="segment-label">{segment.label}</span>
          </button>
        ))}
      </div>
      <p className="segment-detail" aria-live="polite"><strong>{current.label}, {current.value} of {total}.</strong> {current.detail}</p>
    </div>
  );
}
