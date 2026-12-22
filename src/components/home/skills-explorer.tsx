"use client";

import Link from "next/link";
import { useState } from "react";
import { technologyGroups, workAreas, type WorkAreaId } from "@/content/technologies";
import styles from "./skills-explorer.module.css";

type Selection = { kind: "skill"; name: string } | { kind: "work"; id: WorkAreaId } | null;

const allSkills = technologyGroups.flatMap(({ items }) => items);

function summary(selection: Selection) {
  if (!selection) return "Pick a skill to see where I used it, or a piece of work to see its stack.";
  if (selection.kind === "work") {
    const label = workAreas.find(({ id }) => id === selection.id)?.label;
    const count = allSkills.filter(({ usedIn }) => usedIn.includes(selection.id)).length;
    return `${label} uses ${count} of these skills.`;
  }
  const usedIn = allSkills.find(({ name }) => name === selection.name)?.usedIn ?? [];
  const labels = workAreas.filter(({ id }) => usedIn.includes(id)).map(({ label }) => label);
  if (labels.length === workAreas.length) return `I used ${selection.name} in all of these.`;
  return `I used ${selection.name} in ${new Intl.ListFormat("en-GB").format(labels)}.`;
}

/** Two linked lists: choosing a skill lights up the work it was used in, and the other way round. */
export function SkillsExplorer() {
  const [selection, setSelection] = useState<Selection>(null);

  const toggle = (next: NonNullable<Selection>) =>
    setSelection((current) => (JSON.stringify(current) === JSON.stringify(next) ? null : next));

  const skillOn = (name: string, usedIn: WorkAreaId[]) =>
    selection?.kind === "skill" ? selection.name === name : selection?.kind === "work" && usedIn.includes(selection.id);
  const workOn = (id: WorkAreaId) =>
    selection?.kind === "work"
      ? selection.id === id
      : selection?.kind === "skill" && Boolean(allSkills.find(({ name }) => name === selection.name)?.usedIn.includes(id));

  return (
    <div className={styles.explorer} data-active={selection ? true : undefined}>
      <ul className={`sheet ${styles.groups}`}>
        {technologyGroups.map((group) => (
          <li className={styles.group} key={group.title}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.chips} aria-label={group.title}>
              {group.items.map(({ name, usedIn }) => (
                <li key={name}>
                  {usedIn.length ? (
                    <button
                      type="button"
                      className={styles.chip}
                      data-on={skillOn(name, usedIn) || undefined}
                      aria-pressed={selection?.kind === "skill" && selection.name === name}
                      onClick={() => toggle({ kind: "skill", name })}
                    >
                      {name}
                    </button>
                  ) : (
                    <span className={`${styles.chip} ${styles.plain}`}>{name}</span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className={`sheet ${styles.work}`}>
        <p className={styles.summary} role="status">{summary(selection)}</p>
        <ul className={styles.workList} aria-label="Where these skills were used">
          {workAreas.map(({ id, label, href }) => (
            <li key={id} className={styles.workItem} data-on={workOn(id) || undefined}>
              <button
                type="button"
                className={styles.workButton}
                aria-pressed={selection?.kind === "work" && selection.id === id}
                onClick={() => toggle({ kind: "work", id })}
              >
                <span className={styles.pixel} aria-hidden="true" />
                {label}
              </button>
              <Link className={styles.open} href={href} aria-label={`Open ${label}`}>Open</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
