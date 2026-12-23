"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import styles from "./ui.module.css";

export type TerminalLine = {
  kind: "cmd" | "step" | "ok" | "fail" | "note";
  text: string;
  status?: string;
};

type TerminalProps = {
  title?: string;
  lines: TerminalLine[];
  /** Show the replay button. Turn off when the terminal sits inside a link. */
  replay?: boolean;
};

const MS_PER_CHAR = 25;
const MAX_TOTAL_MS = 1200;
const PREFIX: Record<TerminalLine["kind"], number> = { cmd: 2, step: 2, ok: 2, fail: 2, note: 0 };

/** Per-line reveal timing: ~25ms a character, capped so the whole run is at most ~1.2s. */
export function typingSchedule(lines: TerminalLine[]) {
  const counts = lines.map((line) => PREFIX[line.kind] + line.text.length + (line.status ? line.status.length + 1 : 0));
  const total = counts.reduce((sum, n) => sum + n, 0);
  const perChar = Math.min(MS_PER_CHAR, total > 0 ? MAX_TOTAL_MS / total : MS_PER_CHAR);
  let at = 0;
  return counts.map((chars) => {
    const entry = { chars, delay: Math.round(at * perChar), duration: Math.max(1, Math.round(chars * perChar)) };
    at += chars;
    return entry;
  });
}

/**
 * All text is in the server HTML. The typing is a clip-path reveal only, started from script the
 * first time the terminal scrolls into view, so it reads fine with JS off or reduced motion.
 */
export function Terminal({ title, lines, replay = true }: TerminalProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [run, setRun] = useState(0);
  const schedule = useMemo(() => typingSchedule(lines), [lines]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    setCanAnimate(true);
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRun((n) => (n === 0 ? 1 : n));
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.terminal} ref={rootRef}>
      <div className={styles.terminalBar}>
        <span className={styles.terminalDot} aria-hidden="true" />
        <span className={styles.terminalDot} aria-hidden="true" />
        <span className={styles.terminalDot} aria-hidden="true" />
        {title ? <span className={styles.terminalTitle}>{title}</span> : null}
        {replay && canAnimate ? (
          <button type="button" className={styles.termReplay} aria-label="Replay terminal animation" onClick={() => setRun((n) => n + 1)}>
            <span aria-hidden="true">↻</span>
          </button>
        ) : null}
      </div>
      <div className={run > 0 ? `${styles.terminalBody} ${styles.termTyping}` : styles.terminalBody} key={run}>
        {lines.map((line, i) => {
          const t = schedule[i];
          const style: CSSProperties | undefined =
            run > 0
              ? { animationDuration: `${t.duration}ms`, animationDelay: `${t.delay}ms`, animationTimingFunction: `steps(${t.chars}, end)` }
              : undefined;
          return (
            <div key={`${line.kind}-${i}`} className={styles[`term-${line.kind}`] ?? styles.termNote}>
              <span className={styles.termReveal} style={style}>
                {line.kind === "cmd" ? <span className={styles.termPrompt} aria-hidden="true">$ </span> : null}
                {line.kind === "step" ? <span className={styles.termArrow} aria-hidden="true">→ </span> : null}
                {line.kind === "ok" ? <span aria-hidden="true">✓ </span> : null}
                {line.kind === "fail" ? <span aria-hidden="true">✕ </span> : null}
                {line.text}
                {line.status ? <span className={styles.termStatus}> {line.status}</span> : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
