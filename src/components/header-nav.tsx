"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./home/home.module.css";

type Item = { label: string; href: string };

const idOf = (href: string) => href.split("#")[1] ?? "";

/** Main nav. On the home page the link of the section crossing the middle of the viewport is underlined. */
export function HeaderNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = items
      .map((item) => document.getElementById(idOf(item.href)))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          // Leaving a section clears it, so nothing stays underlined back up in the hero.
          setActive((current) => (entry.isIntersecting ? id : current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={styles.navLink}
              aria-current={active === idOf(item.href) ? "location" : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
