import { SectionHeading } from "@/components/ui";
import { SkillsExplorer } from "@/components/home/skills-explorer";
import styles from "./home.module.css";

/** 03 / Skills: the five resume groups, linked to the work each skill was used in. */
export function SkillsSection() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <SectionHeading index="03" title="Skills" id="skills-title" />
      <SkillsExplorer />
    </section>
  );
}
