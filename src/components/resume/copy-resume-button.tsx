"use client";

import { useEffect, useRef, useState } from "react";
import ui from "@/components/ui/ui.module.css";

/** Copies the whole resume as plain text, for application forms. */
export function CopyResumeButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <>
      <button type="button" className={`${ui.button} ${ui.secondary} ${ui.md}`} onClick={copy}>
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy as text"}
      </button>
      <span className="sr-only" role="status">
        {state === "copied" ? "Resume copied as plain text" : state === "failed" ? "Copying failed. Download the PDF instead." : ""}
      </span>
    </>
  );
}
