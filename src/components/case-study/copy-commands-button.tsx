"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./deep-dive.module.css";

export function CopyCommandsButton({ commands }: { commands: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(commands);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  const message = state === "copied" ? "Copied" : state === "failed" ? "Select and copy by hand" : "";
  return (
    <>
      <button type="button" className={styles.copy} onClick={copy}>{message || "Copy commands"}</button>
      <span className="sr-only" role="status">{message}</span>
    </>
  );
}
