import { SkillsExplorer } from "@/components/home/skills-explorer";
import { Band } from "@/components/pixel/band";

/** 03 / Skills: sixteen core tools, each linked to the work it was used in. */
export function SkillsSection() {
  return (
    <Band id="skills" index="03" title="Skills" paper="pad">
      <SkillsExplorer />
    </Band>
  );
}
