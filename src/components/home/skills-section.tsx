import { SkillsExplorer } from "@/components/home/skills-explorer";
import { Band } from "@/components/pixel/band";

/** 03 / Skills: the five resume groups, linked to the work each skill was used in. */
export function SkillsSection() {
  return (
    <Band id="skills" index="03" title="Skills" paper="pad">
      <SkillsExplorer />
    </Band>
  );
}
