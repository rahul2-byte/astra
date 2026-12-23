import type { ComponentType } from "react";
import { ChainDemo } from "./chain-demo";
import { CiteDemo } from "./cite-demo";
import { FactDemo } from "./fact-demo";
import { FusionDemo } from "./fusion-demo";
import { GuardDemo } from "./guard-demo";
import { RankDemo } from "./rank-demo";

/** One thing to play with per project, and what is real about it. */
export const demos: Record<string, { Demo: ComponentType; title: string; note: string; source: string }> = {
  undercurrent: {
    Demo: ChainDemo,
    title: "Can you fake a prediction?",
    note: "The posts are from a real thread in the replay. As in the live system, each fingerprint is a SHA-256 of the post and of the one before it. They are shortened here to fit.",
    source: "docs/decisions/0021-live-predictions.md",
  },
  tripline: {
    Demo: GuardDemo,
    title: "Can you sneak one past?",
    note: "These are the 11 malicious updates in my benchmark. Each guard reacts the way it did in the published results.",
    source: "results/results.md",
  },
  "fin-ai": {
    Demo: FactDemo,
    title: "Can you make up a number?",
    note: "The company and its figures are examples. The check is the same rule the agent runs before it publishes a report.",
    source: "backend/app/core/agent_loop/publication.py#L359-L363",
  },
  "lora-reproduction": {
    Demo: RankDemo,
    title: "How little can you train?",
    note: "The arithmetic is the study’s: 36,864 adapter weights for each step of rank, plus 592,130 for the classifier. The main runs used rank 8.",
    source: "docs/results.md",
  },
  "movie-recommendation-system": {
    Demo: FusionDemo,
    title: "Who picks the film?",
    note: "The four lists are examples. They are merged by the real rule: a film earns 1 / (60 + its position) from every list it is on.",
    source: "backend/retrieval/rank_fusion.py#L6-L10",
  },
  "document-qa-chatbot": {
    Demo: CiteDemo,
    title: "Can you cite a page that isn’t there?",
    note: "A citation survives only if its file and page match a passage the search really found. With none left, the answer is dropped.",
    source: "src/answer.py#L301-L312",
  },
};
