"use client";

import Link from "next/link";
import { useState } from "react";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { skillIcons } from "@/components/pixel/skill-icons";
import { stickerFor } from "@/content/art";
import { technologyGroups, workAreas } from "@/content/technologies";
import styles from "./skills-explorer.module.css";

const allSkills = technologyGroups.flatMap(({ items }) => items);

/** Enough places to make the point; Python alone would list nine. */
const SHOWN = 4;

/** A small sticker collection. Pick a skill and the card beside it says what I did with it, and where. */
export function SkillsExplorer() {
  const [picked, setPicked] = useState("PyTorch");
  const skill = allSkills.find(({ name }) => name === picked)!;
  const places = workAreas.filter(({ id }) => skill.usedIn.includes(id));

  return (
    <div className={styles.explorer}>
      <div className={`sheet ${styles.album}`}>
        <span className={`tape ${styles.albumTape}`} aria-hidden="true" />
        {technologyGroups.map((group) => (
          <section key={group.title}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.slots} aria-label={group.title}>
              {group.items.map(({ name, short }) => (
                <li key={name}>
                  <button type="button" className={styles.slot} aria-pressed={name === picked} onClick={() => setPicked(name)}>
                    <PixelSprite art={skillIcons[name]} scale={4} sticker className={styles.icon} />
                    <span>{short ?? name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className={`sheet ${styles.card}`}>
        <span className={`tape ${styles.cardTape}`} aria-hidden="true" />
        <div className={styles.cardArt} aria-hidden="true">
          <PixelSprite key={skill.name} art={skillIcons[skill.name]} scale={9} sticker className={styles.pop} />
        </div>
        <div className={styles.cardText} role="status">
          <p className={styles.cardName}>{skill.short ?? skill.name}</p>
          <p className={styles.cardHow}>{skill.how}</p>
        </div>
        <ul className={styles.used} aria-label={`Where I used ${skill.short ?? skill.name}`}>
          {places.slice(0, SHOWN).map(({ id, short, href }) => (
            <li key={id}>
              <Link href={href}>
                <PixelSprite art={stickerFor[id]} scale={2} sticker />
                <span>{short}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          {places.length > SHOWN ? <li className={styles.rest}>and {places.length - SHOWN} more</li> : null}
        </ul>
      </div>
    </div>
  );
}
