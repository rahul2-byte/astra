import { Chip, SectionHeading } from "@/components/ui";
import { SkillChip } from "@/components/interactive/skill-chip";
import { projectsForSkill, projectTitles } from "@/components/interactive/skill-links";
import { technologyGroups } from "@/content/technologies";
import styles from "./home.module.css";

/** 04 / Skills — the five resume groups as label + chip rows. Chips used in a project link to its row. */
export function SkillsSection() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <SectionHeading index="04" title="Skills" id="skills-title" />
      <ul className={styles.skillList}>
        {technologyGroups.map((group) => (
          <li className={styles.skillRow} key={group.title}>
            <h3 className={styles.skillLabel}>{group.title}</h3>
            <div className={styles.chipRow} aria-label={group.title}>
              {group.items.map((item) => {
                const slugs = projectsForSkill(item.name);
                return slugs.length ? (
                  <SkillChip key={item.name} name={item.name} slugs={slugs} titles={projectTitles(slugs)} />
                ) : (
                  <Chip key={item.name}>{item.name}</Chip>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
