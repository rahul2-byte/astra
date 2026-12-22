"use client";

import { useState } from "react";
import { Console, Key } from "./console";
import { FULL_MODEL, trainable } from "./rules";
import styles from "./play.module.css";

const RANKS = [1, 2, 4, 8, 16, 32, 64];
const COLS = 50;
const CELLS = 1000;

/** LoRA: turn the rank up and down and see how much of the model you would be training. */
export function RankDemo() {
  const [step, setStep] = useState(3);
  const rank = RANKS[step];
  const weights = trainable(rank);
  const lit = Math.round((weights / FULL_MODEL) * CELLS);

  return (
    <Console
      slug="lora-reproduction"
      goal="Turn the rank up. How much of the model do you have to train?"
      controls={
        <>
          <Key onClick={() => setStep(step - 1)} disabled={step === 0}>− Rank</Key>
          <label className={styles.dial}>
            <span>Rank {rank}</span>
            <input type="range" min={0} max={RANKS.length - 1} step={1} value={step} aria-valuetext={`Rank ${rank}`} onChange={(event) => setStep(Number(event.target.value))} />
          </label>
          <Key onClick={() => setStep(step + 1)} disabled={step === RANKS.length - 1}>+ Rank</Key>
          <Key big onClick={() => setStep(3)} disabled={step === 3}>Study setting</Key>
        </>
      }
    >
      <svg className={styles.weights} viewBox={`0 0 ${COLS} ${CELLS / COLS}`} shapeRendering="crispEdges" role="img" aria-label={`${lit} of 1,000 squares are lit`}>
        {Array.from({ length: CELLS }, (_, i) => (
          <rect key={i} x={(i % COLS) + 0.1} y={Math.floor(i / COLS) + 0.1} width={0.8} height={0.8} data-lit={i < lit || undefined} />
        ))}
      </svg>
      <p className={styles.legend}>Each square is about 125,000 of the model’s weights. The green ones get trained.</p>
      <dl className={styles.readout} aria-live="polite">
        <div><dt>You train</dt><dd>{weights.toLocaleString("en-US")}</dd></div>
        <div><dt>Share of the model</dt><dd>{((weights / FULL_MODEL) * 100).toFixed(2)}%</dd></div>
        <div><dt>Full training</dt><dd>{FULL_MODEL.toLocaleString("en-US")}</dd></div>
      </dl>
    </Console>
  );
}
