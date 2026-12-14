"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./interactive.module.css";

/** A "#" button for section headings: copies the page URL with this section's hash. */
export function CopyLinkButton({ targetId, label }: { targetId: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    const url = `${window.location.origin}${window.location.pathname}#${targetId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      <button type="button" className={styles.copyLink} data-copied={copied || undefined} aria-label={`Copy link to ${label}`} onClick={copy}>
        <span aria-hidden="true">{copied ? "copied" : "#"}</span>
      </button>
      <span className="sr-only" role="status">{copied ? "Link copied" : ""}</span>
    </>
  );
}
