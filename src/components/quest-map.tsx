"use client";

import { useId, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { mapIcons, type MapIcon } from "@/components/pixel/map-icons";
import { robot, type SpriteName } from "@/components/pixel/sprites";
import styles from "./quest-map.module.css";

export type Stop = { title: string; icon: MapIcon; text: string; source?: ReactNode };

/** Where the road runs, in percent of the map's height. Stops take turns on the two levels. */
const HIGH = 40;
const LOW = 68;
const level = (i: number) => (i % 2 ? HIGH : LOW);
/** Scenery for the empty grass above every low stop. Each map starts at a different place in the list. */
const SCENERY: SpriteName[] = ["hill", "pond", "tree", "house", "tower", "castle"];

/** An elbow road through the first `until` stops, on a grid 100 units tall and 10 per stop wide. */
function road(until: number) {
  let d = `M5 ${level(0)}`;
  for (let i = 1; i < until; i += 1) d += `H${i * 10}V${level(i)}H${i * 10 + 5}`;
  return d;
}

/**
 * How something works, drawn as the overworld map of an old game. Each stop is one step; the robot walks to the one
 * you pick and the box underneath says what happens there. The stops are tabs, so arrow keys move along the road.
 */
export function QuestMap({ label, stops }: { label: string; stops: Stop[] }) {
  const id = useId();
  const [at, setAt] = useState(0);
  const count = stops.length;
  const land = label.length;

  function go(next: number, focus = false) {
    const to = Math.max(0, Math.min(count - 1, next));
    setAt(to);
    if (focus) document.getElementById(`${id}-stop-${to}`)?.focus({ preventScroll: true });
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    go(next, true);
  }

  return (
    <div className={styles.quest} style={{ "--count": count } as CSSProperties}>
      <div className={styles.map}>
        <svg className={styles.road} viewBox={`0 0 ${count * 10} 100`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className={styles.kerb} d={road(count)} />
          <path className={styles.path} d={road(count)} />
          <path className={styles.walked} d={road(at + 1)} />
        </svg>
        {stops.map(({ title }, i) => i % 2 ? null : (
          <span key={title} className={styles.scenery} style={{ left: `${((i + 0.5) / count) * 100}%` }} aria-hidden="true">
            <PixelSprite art={SCENERY[(land + i / 2) % SCENERY.length]} scale={4} />
          </span>
        ))}
        <div className={styles.stops} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {stops.map(({ title, icon }, i) => (
            <button
              key={title}
              id={`${id}-stop-${i}`}
              type="button"
              role="tab"
              className={styles.stop}
              style={{ "--y": `${level(i)}%` } as CSSProperties}
              aria-selected={i === at}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === at ? 0 : -1}
              data-walked={i <= at || undefined}
              onClick={() => go(i)}
            >
              <PixelSprite art={mapIcons[icon]} scale={mapIcons[icon].length > 13 ? 3 : 4} className={styles.landmark} />
              <span className={styles.tile} aria-hidden="true">{i + 1}</span>
              <span className={styles.name}>{title}</span>
            </button>
          ))}
        </div>
        <span className={styles.robot} style={{ "--x": `${((at + 0.5) / count) * 100}%`, top: `${level(at)}%` } as CSSProperties} aria-hidden="true">
          <PixelSprite art={robot(at === count - 1 ? "happy" : "look")} scale={3} />
        </span>
      </div>

      <div className={styles.dialog}>
        <PixelSprite art={robot(at === count - 1 ? "happy" : "idle")} scale={5} className={styles.face} />
        {/* Every panel sits in the same cell, so the box is as tall as the longest one and never jumps. */}
        <div className={styles.panels}>
          {stops.map(({ title, text, source }, i) => (
            <div key={title} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-stop-${i}`} className={styles.panel} data-on={i === at || undefined}>
              <p className={styles.panelTitle}>{title}</p>
              <p className={styles.panelText}>{text}</p>
              {source}
            </div>
          ))}
        </div>
        <div className={styles.moves}>
          <span className={styles.count}>{at + 1} of {count}</span>
          <button type="button" className={styles.move} onClick={() => go(at - 1)} disabled={at === 0}>← Back</button>
          <button type="button" className={`${styles.move} ${styles.next}`} onClick={() => go(at === count - 1 ? 0 : at + 1)}>
            {at === count - 1 ? "Start again" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
