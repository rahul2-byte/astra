"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/interactive/motion";
import styles from "./pixel.module.css";

const CELL = 24; // matches --cell in globals.css, so ink fills the printed squares
const FADE_MS = 1100;
const MAX_FLOWERS = 60;
const PETALS = ["#00c454", "#ff3c5e", "#ff8a3c"];
const FLOWER = ["..p..", ".pwp.", "..p..", "..g..", "..gg.", "..g..", "..g.."];
/** Clicking any of these is a real interaction or reading, not a click on bare paper. */
const NOT_PAPER = "a,button,input,label,summary,svg,img,p,h1,h2,h3,li,dl,figure,header,footer,[data-sheet]";

/** The squared paper itself: the cursor leaves ink that dries out, and clicking bare paper plants a flower. */
export function Paper() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext?.("2d");
    if (!canvas || !ctx) return;
    const still = prefersReducedMotion();
    const ink = new Map<string, number>();
    const flowers: { x: number; y: number; petal: string; born: number }[] = [];
    let frame = 0;
    let planted = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      request();
    };
    const draw = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const [key, born] of ink) {
        const age = (now - born) / FADE_MS;
        if (age >= 1) { ink.delete(key); continue; }
        alive = true;
        const [cx, cy] = key.split(",").map(Number);
        ctx.fillStyle = `rgb(0 214 92 / ${Math.ceil((1 - age) * 4) * 0.09})`;
        ctx.fillRect(cx * CELL + 1 - window.scrollX, cy * CELL + 1 - window.scrollY, CELL - 1, CELL - 1);
      }
      for (const { x, y, petal, born } of flowers) {
        const rows = still ? FLOWER.length : Math.min(FLOWER.length, Math.ceil((now - born) / 60));
        if (rows < FLOWER.length) alive = true;
        for (let r = 0; r < rows; r += 1) {
          const line = FLOWER[FLOWER.length - rows + r];
          [...(line ?? "")].forEach((pixel, c) => {
            if (pixel === ".") return;
            ctx.fillStyle = pixel === "p" ? petal : pixel === "w" ? "#fff" : "#0a7a3c";
            ctx.fillRect(x + (c - 2.5) * 4 - window.scrollX, y - (rows - r) * 4 - window.scrollY, 4, 4);
          });
        }
      }
      if (alive) request();
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };

    const onMove = (event: PointerEvent) => {
      if (still || event.pointerType === "touch") return;
      ink.set(`${Math.floor((event.clientX + window.scrollX) / CELL)},${Math.floor((event.clientY + window.scrollY) / CELL)}`, performance.now());
      request();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.target.closest(NOT_PAPER)) return;
      if (flowers.length >= MAX_FLOWERS) flowers.shift();
      flowers.push({ x: event.clientX + window.scrollX, y: event.clientY + window.scrollY, petal: PETALS[planted % PETALS.length], born: performance.now() });
      planted += 1;
      request();
    };
    const onScroll = () => { if (flowers.length || ink.size) request(); };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={ref} className={styles.paper} aria-hidden="true" />;
}
