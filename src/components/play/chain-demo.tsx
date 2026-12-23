"use client";

import { useState } from "react";
import { Console, Key } from "./console";
import { chain } from "./rules";
import styles from "./play.module.css";

const POSTS = [
  { time: "18:04", text: "80% sure: a sudden move within 6 hours" },
  { time: "18:46", text: "Now 67% sure, was 80%" },
  { time: "19:11", text: "It moved: up 9 points, 20.0¢ to 29.3¢" },
  { time: "03:27", text: "The new price held" },
];
const CHEATS = ["99% sure: a sudden move within 6 hours", "Now 95% sure, was 80%", "It moved: up 60 points, 20.0¢ to 80.3¢", "The new price doubled"];
const original = POSTS.map(({ text }) => text);
const seals = chain(original);

/** Undercurrent: rewrite a prediction after the fact and watch the fingerprints give you away. */
export function ChainDemo() {
  const [texts, setTexts] = useState(original);
  const now = chain(texts);
  const firstBroken = now.findIndex((hash, i) => hash !== seals[i]);
  const caught = firstBroken !== -1;
  const edit = (i: number, text: string) => setTexts(texts.map((old, at) => (at === i ? text : old)));

  return (
    <Console
      slug="undercurrent"
      goal="Try to cheat. Rewrite an old post so the prediction looks better."
      controls={
        <>
          {POSTS.map(({ time }, i) => <Key key={time} onClick={() => edit(i, CHEATS[i])} on={texts[i] !== original[i]}>Fake {time}</Key>)}
          <Key big onClick={() => setTexts(original)} disabled={!caught}>Undo</Key>
        </>
      }
    >
      <ol className={styles.chain}>
        {POSTS.map(({ time }, i) => {
          const ok = now[i] === seals[i];
          return (
            <li key={time} data-ok={ok}>
              <span className={styles.time}>{time}</span>
              <textarea rows={2} value={texts[i]} onChange={(event) => edit(i, event.target.value.replaceAll("\n", ""))} aria-label={`Post at ${time}`} spellCheck={false} />
              <span className={styles.hash}><span className="sr-only">Fingerprint </span>{now[i].slice(0, 12)}<strong>{ok ? "sealed" : "broken"}</strong></span>
            </li>
          );
        })}
      </ol>
      <p className={styles.verdict} data-bad={caught || undefined} role="status">
        {caught
          ? `Caught. You changed the ${POSTS[firstBroken].time} post, and ${POSTS.length - firstBroken === 1 ? "its fingerprint no longer matches" : `${POSTS.length - firstBroken} fingerprints no longer match`}.`
          : "All four posts match their fingerprints. Nobody has touched the record."}
      </p>
    </Console>
  );
}
