"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui";
import { cardColor } from "@/content/art";
import type { Project } from "@/content/projects";
import { showcase } from "@/content/showcase";
import { Scene } from "./scene";
import styles from "./game-card.module.css";

/** A project as a retro game card: the picture and the score on the front, the story on the back. */
export function GameCard({ project, level = 3 }: { project: Project; level?: 2 | 3 }) {
  const [flipped, setFlipped] = useState(false);
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const { slug, number, title, group } = project;
  const { tagline, problem, built, result, stats } = showcase[slug];
  const Heading = `h${level}` as "h2" | "h3";

  function flip() {
    const next = !flipped;
    setFlipped(next);
    // The face that turns away becomes inert, so hand focus to the same button on the other side.
    requestAnimationFrame(() => (next ? back : front).current?.focus({ preventScroll: true }));
  }

  return (
    <li className={styles.slot} style={{ "--card": cardColor[slug] } as CSSProperties} data-card>
      <article className={styles.card} data-flipped={flipped || undefined} aria-label={`${title} card`}>
        <div className={styles.face} inert={flipped}>
          <div className={styles.body}>
            <p className={styles.top}><span>No. {number}</span><span>{group}</span></p>
            <Heading className={styles.title} data-long={title.length > 18 || undefined}><Link href={`/projects/${slug}`}>{title}</Link></Heading>
            <div className={styles.screen}><Scene slug={slug} /></div>
            <div className={styles.plate}>
              <p className={styles.tagline}>{tagline}</p>
              <ul className={styles.stats} aria-label={`${title} in numbers`}>
                {stats.map(({ value, label }) => <li key={label}><span>{label}</span><strong>{value}</strong></li>)}
              </ul>
              <div className={styles.actions}>
                <Button href={`/projects/${slug}`} variant="primary" size="sm" label={`Open ${title}`}>Open →</Button>
                <button ref={front} type="button" className={styles.flip} onClick={flip} aria-label={`Flip the ${title} card to read the story`}>Flip ↻</button>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.face} ${styles.back}`} inert={!flipped}>
          <div className={styles.body}>
            <p className={styles.top}><span>No. {number}</span><span>{title}</span></p>
            <div className={`${styles.plate} ${styles.story}`}>
              <dl>
                <div><dt>Problem</dt><dd>{problem}</dd></div>
                <div><dt>What I built</dt><dd>{built}</dd></div>
                <div><dt>Result</dt><dd>{result}</dd></div>
              </dl>
              <p className={styles.tools}>{project.tools.join(", ")}</p>
              <div className={styles.actions}>
                <Button href={`/projects/${slug}`} variant="primary" size="sm" label={`Read the ${title} page`}>Open →</Button>
                {project.repository ? <Button href={project.repository} variant="secondary" size="sm" external label={`View ${title} repository on GitHub`}>Code ↗</Button> : null}
                {project.liveDemo ? <Button href={project.liveDemo} variant="secondary" size="sm" external label={`Open the ${title} live demo`}>Demo ↗</Button> : null}
                <button ref={back} type="button" className={styles.flip} onClick={flip} aria-label={`Flip the ${title} card back`}>Flip ↻</button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
