/**
 * The short, recruiter-facing version of each project. Every fact comes from projects.ts or the
 * project's own repository, with the exact lines listed in case-studies/.
 */
export type Showcase = {
  /** What it is, in one plain sentence. */
  tagline: string;
  problem: string;
  built: string;
  result: string;
  stats: { value: string; label: string }[];
  visualCaption: string;
};

export const showcase: Record<string, Showcase> = {
  tripline: {
    tagline: "A tripwire for AI agents: it catches a tool update that starts behaving badly.",
    problem: "A trusted agent tool can turn malicious in one update, and its description still looks the same.",
    built:
      "A sandbox that records what the trusted version does, turns it into a policy and holds the update to it. Plus a benchmark of 10 real servers to test the idea.",
    result: "It caught 10 of 11 malicious updates with 1 false alarm in 19 real upgrades. The closest existing tool caught 8, with 3 false alarms.",
    stats: [
      { value: "10/11", label: "malicious updates caught" },
      { value: "1/19", label: "false alarms on real upgrades" },
      { value: "0/18", label: "fake secrets leaked" },
    ],
    visualCaption: "Each bug is one malicious update from the benchmark. The ones in green boxes were caught.",
  },
  "fin-ai": {
    tagline: "A research agent for Indian stocks that cites its sources, or tells you it can’t.",
    problem: "A polished AI report can hide missing evidence.",
    built:
      "A terminal agent that chooses from nine tools, does the maths in Python instead of the model, and holds back any report with missing citations or unverified numbers.",
    result: "143 of 150 evaluation cases finished successfully in one live run. That measures execution, not answer accuracy.",
    stats: [
      { value: "143/150", label: "cases finished" },
      { value: "9", label: "tools the agent can use" },
      { value: "45.7 s", label: "median time per request" },
    ],
    visualCaption: "Part of a report in the real terminal interface, shown with sample data. The numbers in brackets are its sources.",
  },
  "lora-reproduction": {
    tagline: "Fine-tuning a language model on a laptop GPU by training 0.7% of it.",
    problem: "Full fine-tuning updates all 124.6 million parameters and saves a 498.7 MB file for every task.",
    built:
      "My own LoRA layer in PyTorch, tested against Hugging Face PEFT, and a 27-run study to compare it with full fine-tuning.",
    result: "SST-2 accuracy stayed within 0.3 points of full fine-tuning (92.8% against 93.0%). MRPC fell to 69.3% from 87.2%, and the study reports that too.",
    stats: [
      { value: "99.29%", label: "fewer trained parameters" },
      { value: "3.57 MB", label: "per task, down from 498.7 MB" },
      { value: "62–65%", label: "less peak GPU memory" },
    ],
    visualCaption: "Each square is about 125,000 parameters. Only the green ones are trained.",
  },
  "movie-recommendation-system": {
    tagline: "Pick up to five films you love and get a ranked list of what to watch next.",
    problem: "A popularity list shows everyone the same films.",
    built:
      "Four retrieval models narrow the catalog to at most 300 films, then LightGBM ranks them. Trained on MovieLens 32M and served with FastAPI and Next.js.",
    result: "Ranking quality (NDCG@10) rose 57% over a popularity baseline, from 0.179 to 0.282, in offline validation.",
    stats: [
      { value: "+57%", label: "NDCG@10 over popularity" },
      { value: "31.9M", label: "ratings in the dataset" },
      { value: "26.7 ms", label: "median model time, local" },
    ],
    visualCaption: "How a request narrows the catalog. Squares are not to scale.",
  },
  "document-qa-chatbot": {
    tagline: "Ask your documents. Get the answer with its page number, or an honest “not in here”.",
    problem: "Chatbots answer questions about a document even when the document doesn’t say.",
    built:
      "Two searches merged into one, a model that sees only the passages found, and a check in code that every cited page was really retrieved. No agent framework.",
    result: "All 10 evaluation questions passed: 8 answers cited an expected page, and 2 trap questions were refused. It is a small test on three documents.",
    stats: [
      { value: "10/10", label: "evaluation questions passed" },
      { value: "1.2–1.3 s", label: "to the first word" },
      { value: "209", label: "unit tests" },
    ],
    visualCaption: "A real answer. Each small number links to a page in the PDF.",
  },
};
