"use client";

import type { PointerEvent, ReactNode } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import styles from "./ui.module.css";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  download?: boolean;
  size?: "md" | "sm";
  /** Accessible name, when the visible text is not enough on its own. */
  label?: string;
};

const PULL_PX = 3;

/** Magnetic pull for the primary button: at most 3px toward the pointer while it is inside the box. */
function pull(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === "touch" || prefersReducedMotion()) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dx = ((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * PULL_PX;
  const dy = ((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * PULL_PX;
  const clamp = (n: number) => Math.max(-PULL_PX, Math.min(PULL_PX, n));
  el.style.translate = `${clamp(dx).toFixed(2)}px ${clamp(dy).toFixed(2)}px`;
}

function release(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.translate = "";
}

export function Button({ href, children, variant = "primary", external = false, download = false, size = "md", label }: ButtonProps) {
  const className = [styles.button, styles[variant], styles[size]].filter(Boolean).join(" ");
  const magnetic = variant === "primary" ? { onPointerMove: pull, onPointerLeave: release, onPointerCancel: release } : {};
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...magnetic}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  );
}
