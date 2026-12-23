"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { robot, type RobotMood } from "@/components/pixel/sprites";
import { GRID, PARAMS, SAMPLES, TEST, predict } from "@/lib/digit-net";
import styles from "./digit-pad.module.css";

const EMPTY: boolean[] = Array(GRID * GRID).fill(false);
const INTRO_AT = 5;
const INTRO = SAMPLES[INTRO_AT];
const INTRO_MS = 1100;
const BAR_STEPS = 8;

const inkPath = (cells: boolean[]) =>
  cells.map((on, i) => (on ? `M${i % GRID} ${Math.floor(i / GRID)}h1v1h-1z` : "")).join("");

/** A 2x2 brush, dragged from one point to the next without gaps. */
function stroke(cells: boolean[], from: [number, number], to: [number, number]) {
  const next = [...cells];
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(to[0] - from[0]), Math.abs(to[1] - from[1])) * 2));
  for (let s = 0; s <= steps; s += 1) {
    const x = Math.round(from[0] + ((to[0] - from[0]) * s) / steps - 1);
    const y = Math.round(from[1] + ((to[1] - from[1]) * s) / steps - 1);
    for (const [cx, cy] of [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]]) {
      if (cx >= 0 && cx < GRID && cy >= 0 && cy < GRID) next[cy * GRID + cx] = true;
    }
  }
  return next;
}

/** "a 7", but "an 8". */
const a = (digit: number) => `${digit === 8 ? "an" : "a"} ${digit}`;

function read(probabilities: number[] | null, answer: number | null): { mood: RobotMood; text: string } {
  if (!probabilities) return { mood: "idle", text: "Draw me a digit." };
  const [first, second] = probabilities.map((p, digit) => ({ p, digit })).sort((x, y) => y.p - x.p);
  if (answer !== null && first.digit !== answer) return { mood: "unsure", text: `I said ${first.digit}. It was ${a(answer)}.` };
  if (first.p >= 0.75) return { mood: "happy", text: `That’s ${a(first.digit)}!` };
  return { mood: "unsure", text: `${a(first.digit).replace("a", "A")}? Or ${a(second.digit)}?` };
}

/** Hero toy: draw a digit on squared paper and a small neural net, running in the page, reads it. */
export function DigitPad() {
  const [cells, setCells] = useState(INTRO.cells);
  const [answer, setAnswer] = useState<number | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [announced, setAnnounced] = useState("");
  const last = useRef<[number, number] | null>(null);
  const introFrame = useRef(0);
  const sampleAt = useRef(INTRO_AT);

  const probabilities = useMemo(() => predict(cells), [cells]);
  const { mood, text } = read(probabilities, answer);
  const best = probabilities ? probabilities.indexOf(Math.max(...probabilities)) : -1;

  // One intro: a real test digit inks itself in, top to bottom, and the bars react as it appears.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const inked = INTRO.cells.flatMap((on, i) => (on ? [i] : []));
    const start = performance.now() + 250;
    let shown = -1;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / INTRO_MS));
      const count = Math.round(t * inked.length);
      if (count !== shown) {
        shown = count;
        const next = [...EMPTY];
        inked.slice(0, count).forEach((i) => { next[i] = true; });
        setCells(next);
      }
      introFrame.current = t < 1 ? requestAnimationFrame(tick) : 0;
    };
    introFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(introFrame.current);
  }, []);

  const stopIntro = () => {
    const running = introFrame.current !== 0;
    cancelAnimationFrame(introFrame.current);
    introFrame.current = 0;
    return running;
  };
  const point = (event: PointerEvent<SVGSVGElement>, x = event.clientX, y = event.clientY): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect();
    return [((x - box.left) / box.width) * GRID, ((y - box.top) / box.height) * GRID];
  };

  function start(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    stopIntro();
    const at = point(event);
    // The first stroke replaces whatever example is on the pad; later strokes add to the drawing.
    const base = last.current === null ? EMPTY : cells;
    last.current = at;
    setAnswer(null);
    setDrawing(true);
    setCells(stroke(base, at, at));
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    if (!drawing || !last.current) return;
    const at = point(event);
    const from = last.current;
    last.current = at;
    setCells((current) => stroke(current, from, at));
  }
  function end() {
    if (!drawing) return;
    setDrawing(false);
    setAnnounced(text);
  }
  function erase() {
    stopIntro();
    setAnswer(null);
    setCells(EMPTY);
    setAnnounced("Pad cleared.");
  }
  function sample() {
    stopIntro();
    sampleAt.current = (sampleAt.current + 7) % SAMPLES.length;
    const next = SAMPLES[sampleAt.current];
    last.current = null;
    setCells(next.cells);
    setAnswer(next.label);
    setAnnounced(read(predict(next.cells), next.label).text);
  }

  return (
    <figure className={`sheet ${styles.pad}`} data-sheet>
      <span className={`tape ${styles.tapeLeft}`} aria-hidden="true" />
      <span className={`tape ${styles.tapeRight}`} aria-hidden="true" />
      <div className={styles.top}>
        <p className={styles.title}>Draw a digit</p>
        <div className={styles.tools}>
          <button type="button" onClick={sample}>Try a sample</button>
          <button type="button" onClick={erase}>Erase</button>
        </div>
      </div>

      <div className={styles.stage}>
        <svg
          className={styles.grid}
          viewBox={`0 0 ${GRID} ${GRID}`}
          shapeRendering="crispEdges"
          role="img"
          aria-label="Drawing pad, 16 by 16 squares. Draw with a pointer, or use the sample button."
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        >
          <path className={styles.ink} d={inkPath(cells)} />
        </svg>
        <div className={styles.reader} aria-hidden="true">
          <p className={styles.bubble}>{text}</p>
          <PixelSprite art={robot(drawing ? "look" : mood)} scale={6} sticker />
        </div>
      </div>
      <p className="sr-only" role="status">{announced}</p>

      <ol className={styles.bars} aria-label="How likely the network thinks each digit is">
        {Array.from({ length: 10 }, (_, digit) => {
          const p = probabilities?.[digit] ?? 0;
          return (
            <li key={digit} data-best={digit === best || undefined}>
              <span className={styles.barTrack}><span style={{ height: `${(Math.round(p * BAR_STEPS) / BAR_STEPS) * 100}%` }} /></span>
              <span>{digit}</span>
              <span className="sr-only">{Math.round(p * 100)}%</span>
            </li>
          );
        })}
      </ol>

      <figcaption className={styles.caption}>
        A real neural network with {PARAMS.toLocaleString("en-US")} parameters, running in your browser. It read {TEST.correct} of {TEST.total} test digits correctly.
      </figcaption>
    </figure>
  );
}
