"use client";

import { useState } from "react";
import { Console, Key } from "./console";
import styles from "./play.module.css";

const FOUND = ["NIST.CSWP.29.pdf, p. 31", "NIST.CSWP.29.pdf, p. 29", "NIST.CSWP.29.pdf, p. 20", "NIST.CSWP.29.pdf, p. 10"];
const CITES = [FOUND[0], FOUND[1], "NIST.CSWP.29.pdf, p. 99", "handbook.pdf, p. 4"];
const SHORT = ["Page 31", "Page 29", "Page 99", "handbook.pdf"];

/** Document chatbot: choose which sources the model claims, and see what the citation check does with them. */
export function CiteDemo() {
  const [picked, setPicked] = useState([true, false, true, false]);
  const cited = CITES.filter((_, i) => picked[i]);
  const valid = cited.filter((cite) => FOUND.includes(cite));

  return (
    <Console
      slug="document-qa-chatbot"
      goal="You are the AI. Cite some pages, real or fake, and see what gets through."
      controls={
        <>
          {SHORT.map((name, i) => <Key key={name} on={picked[i]} onClick={() => setPicked(picked.map((value, at) => (at === i ? !value : value)))}>{name}</Key>)}
          <Key big onClick={() => setPicked([false, false, true, true])}>Only fakes</Key>
        </>
      }
    >
      <p className={styles.question}>What are the four Tiers of the CSF 2.0?</p>
      <div className={styles.found}>
        <span>Pages the search found</span>
        <ul>{FOUND.map((page) => <li key={page}>{page}</li>)}</ul>
      </div>
      <div className={styles.answer} role="status" data-bad={!valid.length || undefined}>
        {valid.length ? (
          <p>Partial, Risk Informed, Repeatable and Adaptive.</p>
        ) : (
          <p>I couldn’t find this in the documents.</p>
        )}
        <ul>
          {cited.map((cite) => {
            const ok = FOUND.includes(cite);
            return <li key={cite} data-ok={ok}>{ok ? cite : <s>{cite}</s>}<b>{ok ? "kept" : "removed"}</b></li>;
          })}
        </ul>
        {valid.length ? null : <p className={styles.legend}>{cited.length ? "Every citation was fake, so the answer was thrown away." : "No source, no answer."}</p>}
      </div>
    </Console>
  );
}
