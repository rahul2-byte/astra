import type { EvidenceTable } from "@/content/projects";

/** A file in the project's repository, with an optional line range: "docs/results.md" or "src/lora.py#L78-L82". */
export type SourcePath = string;

export type Step = { title: string; text: string; source: SourcePath };

export type Excerpt = { title: string; note: string; source: SourcePath; code: string };

export type Shot =
  | { kind: "image"; src: string; width: number; height: number; alt: string; caption: string; wide?: boolean }
  /** Real terminal output, copied from a recorded run. */
  | { kind: "terminal"; title: string; text: string; caption: string; source: SourcePath };

export type DetailTable = EvidenceTable & { title: string; source: SourcePath; accentColumn?: number };

export type HardPart = { title: string; found: string; did: string; source: SourcePath };

/** One figure on the page, the words in the repository that back it, and where they are. */
export type Receipt = { claim: string; quote: string; source: SourcePath };

export type CaseStudy = {
  /** Commit every source link is pinned to, so the lines cannot move. */
  commit: string;
  stats: { value: string; label: string; accent?: boolean }[];
  /** Evidence-table column for this project's own method. */
  accentColumn: number;
  background: string[];
  steps: Step[];
  excerpt: Excerpt;
  shots: Shot[];
  tables: DetailTable[];
  hardParts: HardPart[];
  limits: string[];
  run: { note: string; commands: string; source: SourcePath };
  receipts: Receipt[];
};
