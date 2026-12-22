"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import { DEFAULT_WINDOW, MAX_WINDOW, REFILLS, SAMPLE_COUNT, THEFT, buildSignal, findAlerts, movingAverage } from "@/lib/fuel-signal";
import styles from "./fuel-demo.module.css";

/* The plot is a pixel grid: two readings per column, one path of unit squares per series. */
const PER_COL = 2;
const COLS = SAMPLE_COUNT / PER_COL;
const ROWS = 44;
const TOP = 6;
const LOW = 0.18;
const HIGH = 1;

const rowOf = (value: number) => TOP + Math.round((1 - (value - LOW) / (HIGH - LOW)) * (ROWS - TOP - 1));
const colOf = (index: number) => Math.floor(index / PER_COL);
const pixel = (x: number, y: number, h = 1) => `M${x} ${y}h1v${h}h-1z`;

/** Raw readings: one dim pixel each. */
function rawPath(values: number[]) {
  return values.map((value, i) => pixel(colOf(i), rowOf(value))).join("");
}

/** Smoothed line: one pixel per column, stretched to meet the next column so the line stays joined. */
function linePath(values: number[]) {
  const rows = Array.from({ length: COLS }, (_, c) => rowOf((values[c * PER_COL] + values[c * PER_COL + 1]) / 2));
  return rows
    .map((row, c) => {
      const next = rows[c + 1] ?? row;
      const top = Math.min(row, next);
      return pixel(c, top, Math.max(1, Math.abs(next - row)));
    })
    .join("");
}

function verdict(falseAlarms: number, caught: boolean) {
  if (falseAlarms > 0) return "Too narrow. Sensor noise looks like theft.";
  if (caught) return "Only the real theft is flagged.";
  return "Too wide. The theft is smoothed away.";
}

/** Hero demo: tune a moving-average window on a generated fuel signal and watch the theft alerts change. */
export function FuelDemo() {
  const sliderId = useId();
  const raw = useMemo(() => buildSignal(), []);
  const rawD = useMemo(() => rawPath(raw), [raw]);
  const [size, setSize] = useState(DEFAULT_WINDOW);
  const touched = useRef(false);
  const { lineD, alerts, line } = useMemo(() => {
    const smoothed = movingAverage(raw, size);
    return { lineD: linePath(smoothed), alerts: findAlerts(smoothed), line: smoothed };
  }, [raw, size]);

  const falseAlarms = alerts.filter(({ isTheft }) => !isTheft).length;
  const caught = alerts.some(({ isTheft }) => isTheft);
  const message = verdict(falseAlarms, caught);

  // One intro: the window opens from 1 to its default, so the false alarms clear as you watch.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let step = 1, i = 0; step <= DEFAULT_WINDOW; step += 2, i += 1) {
      timers.push(setTimeout(() => { if (!touched.current) setSize(step); }, 350 + i * 420));
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <figure className={styles.demo}>
      <div className={styles.bar}>
        <span className={styles.name}>Fuel theft detector</span>
        <span className={styles.tag}>generated data</span>
      </div>

      <div className={styles.plot}>
        <svg viewBox={`0 0 ${COLS} ${ROWS}`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path className={styles.raw} d={rawD} />
          <path className={styles.line} d={lineD} />
          {alerts.map(({ index, isTheft }) => {
            const col = colOf(index) - 1;
            return (
              <g key={index} className={isTheft ? styles.hit : styles.miss}>
                <rect x={col - 1} y={0} width={3} height={3} />
                <rect className={styles.stem} x={col} y={3} width={1} height={Math.max(1, rowOf(line[index - 2]) - 4)} />
              </g>
            );
          })}
        </svg>
        <div className={styles.axis} aria-hidden="true">
          {REFILLS.map((index) => (
            <span key={index} style={{ left: `${(index / SAMPLE_COUNT) * 100}%` }}>refill</span>
          ))}
          <span className={styles.axisTheft} style={{ left: `${(THEFT / SAMPLE_COUNT) * 100}%` }}>theft</span>
        </div>
      </div>

      <div className={styles.control}>
        <label htmlFor={sliderId}>Smoothing window</label>
        <output htmlFor={sliderId}>{size} {size === 1 ? "reading" : "readings"}</output>
        <input
          id={sliderId}
          type="range"
          min={1}
          max={MAX_WINDOW}
          step={2}
          value={size}
          style={{ "--fill": `${((size - 1) / (MAX_WINDOW - 1)) * 100}%` } as CSSProperties}
          aria-valuetext={`${size} ${size === 1 ? "reading" : "readings"}. ${falseAlarms} false alarms, theft ${caught ? "caught" : "missed"}. ${message}`}
          onChange={(event) => {
            touched.current = true;
            setSize(Number(event.target.value));
          }}
        />
      </div>

      <dl className={styles.readout}>
        <div data-bad={falseAlarms > 0 || undefined}>
          <dt>False alarms</dt>
          <dd>{falseAlarms}</dd>
        </div>
        <div data-bad={!caught || undefined}>
          <dt>Theft</dt>
          <dd>{caught ? "caught" : "missed"}</dd>
        </div>
      </dl>

      <figcaption className={styles.caption}>
        <span className={styles.verdict}>{message}</span> On real vehicles, smoothing cut monthly theft alerts by 15%: see{" "}
        <a href="#fuel-analytics">Fuel Analytics</a>.
      </figcaption>
    </figure>
  );
}
