"use client";

import type { ReactNode } from "react";
import { spotlightMove } from "@/components/interactive/spotlight";
import spot from "@/components/interactive/interactive.module.css";
import styles from "./ui.module.css";

type CardProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

export function Card({ children, href, className }: CardProps) {
  const cls = `${styles.card} ${spot.spotlight} ${className ?? ""}`.trim();
  if (href) {
    return (
      <a href={href} className={cls} onPointerMove={spotlightMove}>
        {children}
      </a>
    );
  }
  return (
    <div className={cls} onPointerMove={spotlightMove}>
      {children}
    </div>
  );
}
