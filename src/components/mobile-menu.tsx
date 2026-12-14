"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./home/home.module.css";

type Item = { label: string; href: string; number: string };

/** Under 768px the nav collapses into one Menu button that opens a full-screen overlay. */
export function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = overlay.current;
    if (!root) return;
    const focusable = () => [...root.querySelectorAll<HTMLElement>("a[href], button")];
    focusable()[0]?.focus();
    document.body.style.overflow = "hidden";
    const trigger = button.current;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); return; }
      if (event.key !== "Tab") return;
      const els = focusable();
      const first = els[0], last = els[els.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        Menu
      </button>
      {open ? (
        <div id="mobile-menu" ref={overlay} className={styles.menuOverlay} role="dialog" aria-modal="true" aria-label="Site menu">
          <button type="button" className={styles.menuClose} onClick={() => setOpen(false)}>
            Close
          </button>
          <nav className={styles.menuNav} aria-label="Mobile navigation">
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.menuLink} onClick={() => setOpen(false)}>
                    <span className={styles.menuNum} aria-hidden="true">
                      {item.number}.
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
