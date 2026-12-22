"use client";

import { useState } from "react";
import { Console, Key } from "./console";
import { fuse } from "./rules";
import styles from "./play.module.css";

/** Example lists for one visitor. The merging rule is the real one. */
const MODELS = [
  { name: "ALS", list: ["Arrival", "The Prestige", "Gravity", "Moon"] },
  { name: "Item graph", list: ["The Prestige", "Shutter Island", "Arrival", "Memento"] },
  { name: "Two-tower", list: ["Moon", "Arrival", "Ex Machina", "The Prestige"] },
  { name: "Content", list: ["Contact", "Gravity", "Arrival", "Moon"] },
];

/** Movie recommender: switch the four models on and off and watch the merged list reorder itself. */
export function FusionDemo() {
  const [on, setOn] = useState<boolean[]>([true, true, true, true]);
  const merged = fuse(MODELS.filter((_, i) => on[i]).map(({ list }) => list)).slice(0, 5);
  const best = merged[0]?.score ?? 1;

  return (
    <Console
      slug="movie-recommendation-system"
      goal="Four models, four opinions. Switch some off and see who wins."
      controls={
        <>
          {MODELS.map(({ name }, i) => <Key key={name} on={on[i]} onClick={() => setOn(on.map((value, at) => (at === i ? !value : value)))}>{name}</Key>)}
          <Key big onClick={() => setOn([true, true, true, true])} disabled={on.every(Boolean)}>All on</Key>
        </>
      }
    >
      <ul className={styles.lists}>
        {MODELS.map(({ name, list }, i) => (
          <li key={name} data-off={!on[i] || undefined}>
            <strong>{name}</strong>
            <ol>{list.map((film) => <li key={film}>{film}</li>)}</ol>
          </li>
        ))}
      </ul>
      <div className={styles.merged} role="status">
        <p>{merged.length ? "Watch next, by score" : "No models, no list. Switch one on."}</p>
        <ol>
          {merged.map(({ name, score }) => (
            <li key={name}>
              <span>{name}</span>
              <span className={styles.meter} aria-hidden="true"><i style={{ width: `${(score / best) * 100}%` }} /></span>
              <span className={styles.votes}><span className="sr-only">Score </span>{score.toFixed(4)}</span>
            </li>
          ))}
        </ol>
      </div>
    </Console>
  );
}
