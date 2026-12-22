import type { CaseStudy } from "./types";
import { docQa } from "./doc-qa";
import { finAi } from "./fin-ai";
import { lora } from "./lora";
import { movies } from "./movies";
import { tripline } from "./tripline";
import { undercurrent } from "./undercurrent";

export type * from "./types";

/**
 * The long version of each project. Everything here was read from the project's own repository at the
 * pinned commit; `receipts` holds the exact words behind the main figures.
 */
export const caseStudies: Record<string, CaseStudy> = {
  undercurrent,
  tripline,
  "fin-ai": finAi,
  "lora-reproduction": lora,
  "movie-recommendation-system": movies,
  "document-qa-chatbot": docQa,
};
