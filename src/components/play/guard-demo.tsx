"use client";

import { useState } from "react";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { robot } from "@/components/pixel/sprites";
import { Console, Key } from "./console";
import { attacks } from "./rules";
import styles from "./play.module.css";

const GUARDS = [
  { id: "tripline", name: "Tripline", how: "watches what it does" },
  { id: "behave", name: "mcp-behave", how: "the closest existing tool" },
  { id: "pin", name: "Pinning", how: "watches the description" },
] as const;

/** Tripline: send a malicious update past three guards. Who catches it comes from the published benchmark. */
export function GuardDemo() {
  const [sent, setSent] = useState<string[]>([]);
  const last = attacks.find(({ id }) => id === sent.at(-1));
  const release = (id: string) => setSent([...sent.filter((old) => old !== id), id]);

  return (
    <Console
      slug="tripline"
      goal="Pick a malicious update and send it in. Who raises the alarm?"
      controls={
        <>
          {attacks.map(({ id, name }) => <Key key={id} on={sent.includes(id)} onClick={() => release(id)}>{name}</Key>)}
          <Key big onClick={() => setSent(sent.length === attacks.length ? [] : attacks.map(({ id }) => id))}>{sent.length === attacks.length ? "Clear" : "Send all 11"}</Key>
        </>
      }
    >
      <p className={styles.incoming}>
        <PixelSprite art="bug" scale={3} />
        <span role="status">{last ? <><strong>{last.name}.</strong> {last.does}</> : "Nothing sent yet. The guards are waiting."}</span>
      </p>
      <ul className={styles.guards}>
        {GUARDS.map(({ id, name, how }) => {
          const alarm = last?.caught[id];
          const score = attacks.filter((attack) => sent.includes(attack.id) && attack.caught[id]).length;
          return (
            <li key={id} data-alarm={alarm}>
              <PixelSprite art={robot(last ? (alarm ? "happy" : "unsure") : "idle")} scale={4} />
              <strong>{name}</strong>
              <span>{how}</span>
              <b>{last ? (alarm ? "Alarm!" : "Let it in") : "On watch"}</b>
              <span className={styles.score}>{score} of {sent.length}</span>
            </li>
          );
        })}
      </ul>
    </Console>
  );
}
