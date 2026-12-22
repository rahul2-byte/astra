"use client";

import { useState } from "react";
import { Console, Key } from "./console";
import { checkDraft } from "./rules";
import styles from "./play.module.css";

const FACTS: Record<string, string> = { "price.close": "412.30", "price.change": "+1.8%", "signal.rsi": "61.4" };
const HONEST = "Acme closed at [[fact:price.close]], a change of [[fact:price.change]]. RSI is [[fact:signal.rsi]].";

/** FIN-AI: write the model's draft yourself, and see whether the number check lets it through. */
export function FactDemo() {
  const [draft, setDraft] = useState(HONEST);
  const { pieces, refused } = checkDraft(draft, FACTS);
  const bad = pieces.filter(({ kind }) => kind === "loose" || kind === "unknown");
  const add = (text: string) => setDraft(`${draft.trimEnd()} ${text}`.trim());

  return (
    <Console
      slug="fin-ai"
      goal="You are the AI. Try to slip an invented number into the report."
      controls={
        <>
          <Key onClick={() => add("Profit grew 40%.")}>Invent a profit</Key>
          <Key onClick={() => add("Buy below 390.")}>Invent a target</Key>
          <Key onClick={() => add("The close was [[fact:price.close]].")}>Use a real fact</Key>
          <Key big onClick={() => setDraft(HONEST)} disabled={draft === HONEST}>Reset</Key>
        </>
      }
    >
      <label className={styles.draft}>
        <span>Your draft</span>
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} rows={4} spellCheck={false} />
      </label>
      <div className={styles.printed} data-bad={refused || undefined}>
        <span className={styles.printedLabel}>What the reader gets</span>
        <p>
          {pieces.map(({ kind, text }, i) => kind === "text" ? text : <mark key={i} data-kind={kind}>{text}</mark>)}
        </p>
      </div>
      <p className={styles.verdict} data-bad={refused || undefined} role="status">
        {refused
          ? `Refused. Nobody looked up ${bad.slice(0, 3).map(({ text }) => text).join(", ")}${bad.length > 3 ? " and more" : ""}, so nothing is published.`
          : "Published. Every number was filled in from a looked-up fact."}
      </p>
    </Console>
  );
}
