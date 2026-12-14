import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

const norm = (value: string) => value.toLowerCase().replace(/\s+/g, " ").trim();

/** A skill chip like "TensorFlow / Keras" matches the whole name or any " / " part, case-insensitively. */
function termsFor(skill: string): string[] {
  return Array.from(new Set([norm(skill), ...skill.split(" / ").map(norm)]));
}

function stackHas(stack: string[], terms: string[]) {
  return stack.some((item) => terms.includes(norm(item)));
}

/** Slugs of projects whose `tools` contain the skill. Derived from src/content/projects.ts. */
export function projectsForSkill(skill: string): string[] {
  const terms = termsFor(skill);
  return projects.filter((project) => stackHas(project.tools, terms)).map((project) => project.slug);
}

/** Titles of work streams whose `tags` contain the skill. Derived from src/content/experience.ts. */
export function workForSkill(skill: string): string[] {
  const terms = termsFor(skill);
  return experience.workstreams.filter((stream) => stackHas(stream.tags, terms)).map((stream) => stream.title);
}

/** Display titles for the projects matched by a skill, for accessible labels. */
export function projectTitles(slugs: string[]): string[] {
  return slugs.map((slug) => projects.find((p) => p.slug === slug)?.title ?? slug);
}

/** "match" | "dim" | undefined for a project row given the active skill. */
export type ActiveSkill = { name: string; slugs: string[] } | null;

export function rowState(skill: ActiveSkill, slug: string): "match" | "dim" | undefined {
  if (!skill || skill.slugs.length === 0) return undefined;
  return skill.slugs.includes(slug) ? "match" : "dim";
}
