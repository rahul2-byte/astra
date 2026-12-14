"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./home/home.module.css";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      document.body.appendChild(field);
      field.select();
      try { document.execCommand("copy"); } catch { /* the mailto link still works */ }
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button type="button" className={styles.copyButton} onClick={copy} aria-label="Copy email address">
        {copied ? "copied" : "copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">{copied ? "Email copied" : ""}</span>
    </>
  );
}
