"use client";

import Link from "next/link";
import { useState } from "react";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { skillIcons } from "@/components/pixel/skill-icons";
import { stickerFor } from "@/content/art";
import { technologyGroups, workAreas, type Technology, type WorkAreaId } from "@/content/technologies";
import styles from "./skills-explorer.module.css";

type Selection = { kind: "skill"; name: string } | { kind: "work"; id: WorkAreaId };

const allSkills = technologyGroups.flatMap(({ items }) => items);
const START: Selection = { kind: "skill", name: "PyTorch" };
const labelOf = ({ short, name }: Technology) => short ?? name;

/**
 * A sticker collection: one pixel icon per skill, with a square for every piece of work it was used in.
 * The card beside it says what I did with the chosen skill, or lists the stack behind a chosen project.
 */
export function SkillsExplorer() {
  const [selection, setSelection] = useState<Selection>(START);
  const skill = selection.kind === "skill" ? allSkills.find(({ name }) => name === selection.name) : undefined;
  const work = selection.kind === "work" ? workAreas.find(({ id }) => id === selection.id) : undefined;
  const stack = work ? allSkills.filter(({ usedIn }) => usedIn.includes(work.id)) : [];

  return (
    <div className={styles.explorer} data-filter={work ? true : undefined}>
      <div className={styles.works} role="group" aria-label="See the skills behind a piece of work">
        <span className={styles.worksLabel} aria-hidden="true">See the skills behind a piece of work, or pick a skill to see how I used it.</span>
        {workAreas.map(({ id, short }) => {
          const on = work?.id === id;
          return (
            <button key={id} type="button" className={styles.work} aria-pressed={on} onClick={() => setSelection(on ? START : { kind: "work", id })}>
              <PixelSprite art={stickerFor[id]} scale={2} sticker />
              {short}
            </button>
          );
        })}
      </div>

      <div className={`sheet ${styles.album}`}>
        <span className={`tape ${styles.albumTape}`} aria-hidden="true" />
        {technologyGroups.map((group) => (
          <section key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.slots} aria-label={group.title}>
              {group.items.map((item) => {
                const inside = (
                  <>
                    <PixelSprite art={skillIcons[item.name]} scale={4} sticker className={styles.icon} />
                    <span className={styles.name}>{labelOf(item)}</span>
                    <span className={styles.pips} aria-hidden="true">{item.usedIn.map((id) => <i key={id} />)}</span>
                  </>
                );
                return (
                  <li key={item.name}>
                    {item.usedIn.length ? (
                      <button
                        type="button"
                        className={styles.slot}
                        aria-pressed={skill === item}
                        data-on={(work && item.usedIn.includes(work.id)) || undefined}
                        onClick={() => setSelection({ kind: "skill", name: item.name })}
                      >
                        {inside}
                      </button>
                    ) : (
                      <span className={styles.slot}>{inside}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <p className={styles.key}><i aria-hidden="true" /> One square for each piece of work I used it in</p>
      </div>

      <div className={`sheet ${styles.card}`}>
        <span className={`tape ${styles.cardTape}`} aria-hidden="true" />
        <div className={styles.cardArt} aria-hidden="true">
          <PixelSprite key={skill?.name ?? work?.id} art={skill ? skillIcons[skill.name] : stickerFor[work!.id]} scale={skill ? 9 : 7} sticker className={styles.pop} />
        </div>
        <div className={styles.cardText} role="status">
          <p className={styles.cardName}>{skill?.name ?? work?.label}</p>
          <p className={styles.cardHow}>
            {skill ? skill.how : `Built with ${stack.length} of these skills: ${new Intl.ListFormat("en-GB").format(stack.map(labelOf))}.`}
          </p>
        </div>
        <ul className={styles.used} aria-label={skill ? `Where I used ${skill.name}` : "Where to see it"}>
          {workAreas.filter(({ id }) => (skill ? skill.usedIn.includes(id) : id === work?.id)).map(({ id, short, href }) => (
            <li key={id}>
              <Link href={href}>
                <PixelSprite art={stickerFor[id]} scale={2} sticker />
                <span>{short}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
