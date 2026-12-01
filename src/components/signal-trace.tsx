"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

const WIDTH = 800;
const HEIGHT = 220;
const PAD = 16;
const COUNT = 180;
const REFILLS = [62, 128];
const DEFAULT_WINDOW = 9;
const MAX_WINDOW = 21;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Illustrative fuel level: steady drain, two refills, sensor noise and a few spikes. */
function buildSignal() {
  const rand = seeded(11);
  const values: number[] = [];
  let level = 0.82;
  for (let i = 0; i < COUNT; i += 1) {
    if (REFILLS.includes(i)) level = Math.min(0.96, level + 0.5);
    level -= 0.0042 + rand() * 0.0016;
    let noise = (rand() + rand() + rand() - 1.5) * 0.05;
    if (rand() < 0.06) noise += (rand() < 0.5 ? -1 : 1) * (0.08 + rand() * 0.08);
    values.push(Math.min(1, Math.max(0.02, level + noise)));
  }
  return values;
}

function movingAverage(values: number[], size: number) {
  const half = Math.floor(size / 2);
  return values.map((_, i) => {
    const from = Math.max(0, i - half);
    const to = Math.min(values.length - 1, i + half);
    let sum = 0;
    for (let j = from; j <= to; j += 1) sum += values[j];
    return sum / (to - from + 1);
  });
}

const x = (i: number) => PAD + (i * (WIDTH - PAD * 2)) / (COUNT - 1);
const y = (v: number) => PAD + (1 - v) * (HEIGHT - PAD * 2);

function toPath(values: number[]) {
  return values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
}

export function SignalTrace() {
  const sliderId = useId();
  const raw = useMemo(() => buildSignal(), []);
  const rawPath = useMemo(() => toPath(raw), [raw]);
  const [size, setSize] = useState(DEFAULT_WINDOW);
  const touched = useRef(false);
  const smoothPath = useMemo(() => toPath(movingAverage(raw, size)), [raw, size]);

  // One short intro: the smoothed trace settles from the raw signal into its default window.
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      if (touched.current) return;
      const progress = Math.min(1, (now - start - 400) / 1400);
      if (progress <= 0) setSize(1);
      else {
        const eased = 1 - Math.pow(1 - progress, 3);
        setSize(1 + 2 * Math.round((eased * (DEFAULT_WINDOW - 1)) / 2));
      }
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  function update(next: number) {
    touched.current = true;
    setSize(next);
  }

  return (
    <figure className="signal">
      <div className="signal-head">
        <span className="signal-keys" aria-hidden="true">
          <span className="signal-key signal-key-raw">Raw sensor</span>
          <span className="signal-key signal-key-smooth">Smoothed</span>
        </span>
        <label className="signal-window" htmlFor={sliderId}>Smoothing window <output htmlFor={sliderId}>{size}</output></label>
      </div>
      <div
        className="signal-stage"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const box = event.currentTarget.getBoundingClientRect();
          const fraction = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
          update(1 + 2 * Math.round(fraction * ((MAX_WINDOW - 1) / 2)));
        }}
      >
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" focusable="false">
          {REFILLS.map((index) => (
            <line key={index} className="signal-refill-line" x1={x(index)} x2={x(index)} y1={PAD} y2={HEIGHT - PAD} />
          ))}
          <path className="signal-raw" d={rawPath} />
          <path className="signal-smooth" d={smoothPath} />
        </svg>
        {REFILLS.map((index) => (
          <span key={index} className="signal-refill" style={{ left: `${(x(index) / WIDTH) * 100}%` }}>refill</span>
        ))}
      </div>
      <input
        id={sliderId}
        className="signal-slider"
        type="range"
        min={1}
        max={MAX_WINDOW}
        step={2}
        value={size}
        onChange={(event) => update(Number(event.target.value))}
      />
      <figcaption>Illustrative fuel-level signal with two refills, not real data. Wider windows remove sensor noise but also blur the refill steps. That trade-off is what the Fuel Analytics work tunes.</figcaption>
    </figure>
  );
}
