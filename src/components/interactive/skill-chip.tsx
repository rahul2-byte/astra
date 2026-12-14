"use client";

import { useState } from "react";
import { Chip } from "@/components/ui";
import { setActiveSkill } from "./skill-store";
import styles from "./interactive.module.css";

/**
 * A skill chip that highlights the project rows using that technology. `slugs` and `titles` are
 * derived on the server from the content files; a chip with no matching project renders plain.
 */
export function SkillChip({ name, slugs, titles }: { name: string; slugs: string[]; titles: string[] }) {
  const [pinned, setPinned] = useState(false);

  if (slugs.length === 0) return <Chip>{name}</Chip>;

  const on = () => setActiveSkill({ name, slugs });
  const off = () => {
    if (!pinned) setActiveSkill(null);
  };

  return (
    <button
      type="button"
      className={styles.skillButton}
      aria-pressed={pinned}
      aria-label={`${name}, used in ${titles.join(", ")}`}
      onPointerEnter={on}
      onPointerLeave={off}
      onFocus={on}
      onBlur={() => {
        setPinned(false);
        setActiveSkill(null);
      }}
      onClick={() => {
        const next = !pinned;
        setPinned(next);
        if (next) on();
        else setActiveSkill(null);
      }}
    >
      <Chip>{name}</Chip>
    </button>
  );
}
