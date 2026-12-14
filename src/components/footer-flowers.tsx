"use client";

import { useEffect, useRef } from "react";
import styles from "./home/home.module.css";

const PETALS = ["var(--accent)", "var(--pink)", "var(--orange)"];
const WIDTHS = [20, 15, 20, 25, 15, 20, 25, 15, 20, 15, 25, 20];
const REACH = 110; // px: flowers within this distance of the cursor bloom

function Flower({ width, petal }: { width: number; petal: string }) {
  const height = Math.round((width * 7) / 5);
  return (
    <svg width={width} height={height} viewBox="0 0 5 7" shapeRendering="crispEdges" focusable="false">
      <rect x="2" y="0" width="1" height="1" fill={petal} />
      <rect x="1" y="1" width="1" height="1" fill={petal} />
      <rect x="3" y="1" width="1" height="1" fill={petal} />
      <rect x="2" y="1" width="1" height="1" fill="var(--ink)" />
      <rect x="2" y="2" width="1" height="1" fill={petal} />
      <rect x="2" y="3" width="1" height="4" fill="var(--accent)" />
      <rect x="3" y="4" width="1" height="1" fill="var(--accent)" />
    </svg>
  );
}

/** Decorative pixel-flower strip on the footer's top edge. Flowers bloom (scale + colour) as the cursor passes near. */
export function FooterFlowers() {
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flowers = () => Array.from(strip.current?.querySelectorAll<HTMLElement>("[data-flower]") ?? []);
    const set = (el: HTMLElement, v: number) => el.style.setProperty("--bloom", v.toFixed(2));
    const reset = () => flowers().forEach((el) => set(el, 0));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      flowers().forEach((el) => {
        const box = el.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height / 2);
        set(el, Math.max(0, 1 - Math.hypot(dx, dy) / REACH));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div ref={strip} className={styles.flowerStrip} aria-hidden="true">
      {WIDTHS.map((width, i) => (
        <span key={i} data-flower className={styles.flower}>
          <Flower width={width} petal={PETALS[i % PETALS.length]} />
        </span>
      ))}
    </div>
  );
}
