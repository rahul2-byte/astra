"use client";

import { useRef, type PointerEvent } from "react";
import { PixelSprite } from "./pixel-sprite";
import type { SpriteName } from "./sprites";
import styles from "./pixel.module.css";

const SNAP = 4;

/** A decorative sticker you can peel off and move. It snaps to the pixel grid and is hidden from assistive tech. */
export function DraggableSticker({ art, scale, className }: { art: SpriteName; scale?: number; className?: string }) {
  const at = useRef({ x: 0, y: 0 });
  const from = useRef<{ x: number; y: number } | null>(null);

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (!from.current) return;
    const snap = (n: number) => Math.round(n / SNAP) * SNAP;
    at.current = { x: snap(event.clientX - from.current.x), y: snap(event.clientY - from.current.y) };
    event.currentTarget.style.translate = `${at.current.x}px ${at.current.y}px`;
  };
  const drop = (event: PointerEvent<HTMLSpanElement>) => {
    from.current = null;
    delete event.currentTarget.dataset.held;
  };

  return (
    <span
      className={[styles.draggable, className].filter(Boolean).join(" ")}
      aria-hidden="true"
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        from.current = { x: event.clientX - at.current.x, y: event.clientY - at.current.y };
        event.currentTarget.dataset.held = "true";
      }}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
    >
      <PixelSprite art={art} scale={scale} sticker />
    </span>
  );
}
