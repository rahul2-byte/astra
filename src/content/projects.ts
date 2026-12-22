export type EvidenceTable = {
  caption: string;
  headings: string[];
  rows: string[][];
  note: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  /** Index-page filter group. */
  group: "AI agents" | "Document search" | "Fine-tuning" | "Recommenders";
  summary: string;
  role: string;
  tools: string[];
  repository: string;
  evidenceLink: string;
  evidenceLabel: string;
  liveDemo?: string;
  /** A page or video that shows the project, when there is no app to try. */
  showcaseLink?: { href: string; label: string };
  problem: string;
  approach: string[];
  /** "What I built" rows for the case-study key/value list; values restate the facts. */
  what: { label: string; value: string }[];
  workflow: { title: string; detail: string }[];
  evidence?: EvidenceTable;
  limitation: string;
  /** Pixel word shown on the project's art panel. */
  artWord: string;
  /** Headline figures copied from the evidence table, for project cards. */
  headline: { label: string; value: string }[];
  /** Single green metric shown on the project card. */
  cardMetric: { value: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "tripline",
    number: "01",
    title: "Tripline",
    category: "AI agent security · developer tools",
    group: "AI agents",
    summary:
      "Checks an update to an AI agent’s tools before the agent trusts it. It records what the trusted version does, turns that into a policy, and runs the update inside it.",
    role: "Sandbox, policy engine and benchmark",
    tools: ["Python", "C", "MCP", "Docker", "Landlock", "strace", "pytest"],
    repository: "https://github.com/rahul2-byte/tripline-mcp",
    evidenceLink: "https://github.com/rahul2-byte/tripline-mcp/blob/main/results/results.md",
    evidenceLabel: "Read the benchmark",
    showcaseLink: { href: "https://rahul2-byte.github.io/tripline-mcp/", label: "Watch the demo ↗" },
    problem:
      "Coding agents get their tools from MCP servers: small programs that read files, run commands and call the web for the agent. They update like any other package, and one bad update can read your keys and send them away.",
    approach: [
      "Tripline runs the version you already trust in a sandbox and records every file, program and connection it uses. That record becomes a short policy file you can read.",
      "The update then runs under that policy. Anything new is blocked and listed, worst first. It works on any npm or PyPI package.",
      "To see whether it helps, I built a benchmark: 10 real servers, 19 real upgrades and 11 malicious updates, compared with two existing approaches and with no defence at all.",
    ],
    what: [
      { label: "Recorder", value: "docker · strace" },
      { label: "Policy", value: "same behaviour, same bytes" },
      { label: "Enforcement", value: "linux landlock" },
      { label: "Live guard", value: "hook · wrap · ui" },
      { label: "Benchmark", value: "10 servers · 3 seeds" },
    ],
    workflow: [
      { title: "Observe", detail: "Record the trusted version in a sandbox." },
      { title: "Write a policy", detail: "Turn the record into a least-privilege policy." },
      { title: "Run the update", detail: "Run the new version under the old version’s policy." },
      { title: "Compare", detail: "Rank what changed and what was blocked." },
    ],
    evidence: {
      caption: "The benchmark: 11 malicious updates and 19 real, harmless upgrades of 10 public servers.",
      headings: ["Measure", "Tripline", "mcp-behave", "Description pinning"],
      rows: [
        ["Malicious updates caught", "10 / 11", "8 / 11", "1 / 11"],
        ["95% range, updates caught", "62–98%", "43–90%", "2–38%"],
        ["False alarms on real upgrades", "1 / 19", "3 / 19", "5 / 19"],
        ["95% range, false alarms", "1–25%", "6–38%", "12–49%"],
      ],
      note: "An alarm is any finding of medium severity or higher, a rule fixed before the results were produced. Counting low-severity notes too, Tripline reported something on 7 of the 19 harmless upgrades.",
    },
    artWord: "TRIPLINE",
    headline: [
      { label: "Malicious updates caught", value: "10 / 11" },
      { label: "False alarms", value: "1 / 19" },
      { label: "Fake secrets leaked", value: "0 / 18" },
    ],
    cardMetric: { value: "10/11", label: "malicious updates caught" },
    limitation:
      "Tripline only knows what it saw. An update that waits for a certain date got past it, and so would any attack the test calls don’t trigger. It is a strong filter, not proof that an update is safe.",
  },
  {
    slug: "fin-ai",
    number: "02",
    title: "FIN-AI",
    category: "Financial research · applied AI",
    group: "AI agents",
    summary:
      "A research agent for Indian stocks that runs in the terminal. The model writes the report. Code does the maths and checks every number before you see it.",
    role: "CLI and research workflow",
    tools: ["Python", "TypeScript", "Ink", "FastAPI", "TA-Lib", "YFinance", "Upstox", "TinyFish"],
    repository: "https://github.com/rahul2-byte/financial-analyst-system",
    evidenceLink: "https://github.com/rahul2-byte/financial-analyst-system/blob/main/README.md",
    evidenceLabel: "Read the README",
    problem:
      "Stock research combines prices, company data, news, calculations, and model-written summaries. I built FIN-AI to keep sources visible so a polished report cannot hide missing evidence.",
    approach: [
      "You ask about an NSE or BSE stock in the terminal. Simple lookups follow fixed rules. A report on one stock starts from a standard set of evidence, fetched all at once. For other questions a language model picks from nine tools, within set limits. Python does all the calculations.",
      "Before a report is shown, code looks for missing citations, unsupported claims and numbers with no verified source. If the problems can’t be fixed, you get a plain summary of the evidence instead.",
      "I tested it on 150 cases. The data behind each one is saved, so a failed case can be replayed later without calling the live services.",
    ],
    what: [
      { label: "Lookup routes", value: "deterministic" },
      { label: "Tool execution", value: "9 tools · bounded" },
      { label: "Calculations", value: "python, not llm" },
      { label: "Publication checks", value: "fail-closed" },
      { label: "Evaluation", value: "150-case live/replay" },
    ],
    workflow: [
      { title: "Choose a stock", detail: "Resolve the NSE/BSE stock request through deterministic lookup routes." },
      { title: "Collect data", detail: "Use bounded LLM tool execution across nine schema-defined tools." },
      { title: "Run the analysis", detail: "Run financial calculations in Python, not with LLM-generated arithmetic." },
      { title: "Check the report", detail: "Fail closed on missing citations, unsupported major claims, or unverified numeric facts." },
    ],
    evidence: {
      caption: "One live run from the 150-case live/replay evaluation; terminal success measures execution, not answer accuracy.",
      headings: ["Measure", "Observed result", "Context"],
      rows: [
        ["Terminal successes", "143 / 150 (95.3%)", "One live run"],
        ["End-to-end p50 latency", "45.7 s", "One live run"],
        ["End-to-end p95 latency", "110.3 s", "One live run"],
      ],
      note: "The evaluation records execution outcomes and latency. Terminal success is not a measure of financial-answer accuracy or investment performance.",
    },
    artWord: "FIN-AI",
    headline: [
      { label: "Terminal successes", value: "143 / 150" },
      { label: "End-to-end p50", value: "45.7 s" },
      { label: "End-to-end p95", value: "110.3 s" },
    ],
    cardMetric: { value: "143/150", label: "terminal success" },
    limitation:
      "This is a local command-line prototype, not an investment product. The public repository has no evaluation of answer accuracy, investment performance, or production reliability. FastAPI serves only the root and health endpoints; it does not expose the research workflow. Provider data may be incomplete or unavailable.",
  },
  {
    slug: "lora-reproduction",
    number: "03",
    title: "LoRA Reproduction",
    category: "Parameter-efficient fine-tuning · research engineering",
    group: "Fine-tuning",
    summary:
      "I implemented LoRA adapters for RoBERTa and ran 27 experiments. They used far fewer trainable parameters; SST-2 stayed close to full fine-tuning, while MRPC accuracy fell.",
    role: "LoRA implementation and evaluation",
    tools: ["PyTorch", "RoBERTa", "Hugging Face", "PEFT", "CUDA", "pytest"],
    repository: "https://github.com/rahul2-byte/lora-reproduction",
    evidenceLink: "https://github.com/rahul2-byte/lora-reproduction/blob/main/docs/results.md",
    evidenceLabel: "Read the results",
    problem:
      "Fine-tuning a language model normally means updating every weight and saving a full copy for each task. LoRA promises to do it with under 1% of the weights.",
    approach: [
      "I wrote the LoRA layer in PyTorch and added it to RoBERTa’s query and value layers, with the original weights frozen. Tests check it against Hugging Face’s PEFT library, and it can be merged back into the model for use.",
      "Then I ran 27 experiments: 18 compare three training methods on two tasks with three seeds each, one repeats a run with PEFT, and eight change the rank, the scaling or which layers get an adapter.",
    ],
    what: [
      { label: "Custom LoRA adapters", value: "q/v projections" },
      { label: "Base weights", value: "frozen" },
      { label: "Parity tests", value: "peft forward parity" },
      { label: "The study", value: "27 runs · 3 seeds" },
    ],
    workflow: [
      { title: "Set the protocol", detail: "Pin model and data revisions; use GLUE validation only for evaluation." },
      { title: "Train three ways", detail: "Compare head-only training, full fine-tuning, and LoRA across three seeds." },
      { title: "Record the costs", detail: "Track scores, trainable parameters, GPU memory, run time, and artifact size." },
      { title: "Review the results", detail: "Check the saved adapters and report the weak MRPC scores." },
    ],
    evidence: {
      caption: "Mean ± sample standard deviation across three seeds on GLUE validation sets, which were not used for tuning.",
      headings: ["Measure", "Custom LoRA", "Full fine-tuning", "Context"],
      rows: [
        ["Trainable parameters", "887,042", "124,647,170", "99.29% fewer trainable values"],
        ["Task artifact", "3.57 MB", "498.7 MB", "99.28% smaller; base RoBERTa is still needed for LoRA inference"],
        ["SST-2 accuracy", "0.9281 ± 0.0046", "0.9304 ± 0.0024", "Close in this local validation study"],
        ["MRPC accuracy", "0.6928 ± 0.0086", "0.8717 ± 0.0051", "LoRA was weak under the shared settings"],
        ["Peak allocated GPU memory", "0.83–0.92 GiB", "2.35–2.41 GiB", "61.9–64.6% lower PyTorch allocation on one RTX 4050 laptop"],
      ],
      note:
        "All methods used three epochs and the same learning rate. These are validation results, not official GLUE test scores. LoRA predictions on MRPC skewed heavily positive, so F1 alone overstates performance; read it alongside accuracy.",
    },
    artWord: "LoRA",
    headline: [
      { label: "Trainable params", value: "887,042 vs 124,647,170" },
      { label: "SST-2 accuracy", value: "0.9281 vs 0.9304" },
      { label: "MRPC accuracy", value: "0.6928 vs 0.8717" },
    ],
    cardMetric: { value: "99.29%", label: "fewer trainable params" },
    limitation:
      "This is a small study: two tasks, one model, three seeds, and one laptop GPU. The MRPC ablations used one seed. Memory and timing depend on that hardware, and using the adapter still requires the matching base model and tokenizer.",
  },
  {
    slug: "movie-recommendation-system",
    number: "04",
    title: "Movie Recommendation System",
    category: "Recommendation systems · full-stack ML",
    group: "Recommenders",
    summary:
      "A movie recommender seeded with up to five films. Four retrieval models generate candidates; rank fusion combines their lists, and LightGBM reranks the shortlist.",
    role: "Data pipeline, models, and web app",
    tools: ["Python", "PyTorch", "FAISS", "LightGBM", "FastAPI", "Next.js", "AWS Lambda"],
    repository: "https://github.com/rahul2-byte/movie-recommendation-system",
    evidenceLink: "https://github.com/rahul2-byte/movie-recommendation-system/blob/main/README.md",
    evidenceLabel: "Read the README",
    liveDemo: "https://movie-recommendation-system-phi-eight.vercel.app/",
    problem:
      "I wanted recommendations to reflect a few films someone picked, rather than just popularity. I also wanted to rerank a shortlist instead of scoring the full catalog.",
    approach: [
      "MovieLens and TMDB data feed a two-stage pipeline. ALS, item-graph, two-tower, and content models retrieve films; reciprocal-rank fusion combines their lists, and LightGBM reranks the shortlist.",
      "Models, indexes, and feature data ship in an immutable bundle. FastAPI serves requests locally or in Docker on AWS Lambda. The Next.js interface lets people search, choose up to five films, and review recommendations.",
      "The interface includes mood labels, but they do not affect ranking yet. Recommendations use the selected films, and no account is needed.",
    ],
    what: [
      { label: "Pipeline", value: "retrieve → rerank" },
      { label: "Retrievers", value: "4 models" },
      { label: "Rank fusion", value: "reciprocal rank" },
      { label: "Bundle", value: "immutable" },
      { label: "Serving + UI", value: "fastapi · next.js" },
    ],
    workflow: [
      { title: "Choose films", detail: "Pick up to five titles from the catalog." },
      { title: "Find candidates", detail: "Retrieve films with ALS, item-graph, two-tower, and content models." },
      { title: "Rank the list", detail: "Fuse the retrieval lists, then rerank candidates with LightGBM." },
      { title: "Show results", detail: "Add TMDB details and return recommendations through FastAPI." },
    ],
    evidence: {
      caption: "Offline ranking metrics. Latency was measured across 50 warm requests on a local machine.",
      headings: ["Measure", "Popularity", "Rank fusion", "LightGBM"],
      rows: [
        ["NDCG@10", "0.179199", "0.276502", "0.281976"],
        ["MAP@10", "0.118712", "0.192482", "0.195100"],
        ["MRR@10", "0.125135", "0.210940", "0.213656"],
      ],
      note:
        "The local benchmark sent 50 requests with five seed films. In-process p50/p95/p99 latency was 26.70/31.88/34.65 ms; HTTP with cached metadata was 32.02/35.35/37.38 ms. These figures do not include Lambda cold starts or production network overhead.",
    },
    artWord: "RECSYS",
    headline: [
      { label: "NDCG@10, LightGBM", value: "0.281976" },
      { label: "NDCG@10, popularity", value: "0.179199" },
      { label: "p50 latency, local", value: "26.70 ms" },
    ],
    cardMetric: { value: "0.281976", label: "NDCG@10 · LightGBM" },
    limitation:
      "These are offline ranking metrics, not evidence that people liked the recommendations. The latency test covered 50 warm local requests; it does not capture Lambda cold starts, API Gateway, production throughput, or real usage. The ranker also cannot surface a film the retrieval stage missed.",
  },
  {
    slug: "document-qa-chatbot",
    number: "05",
    title: "Document Q&A Chatbot",
    category: "Retrieval-augmented generation · full-stack AI",
    group: "Document search",
    summary:
      "Ask questions about your own documents. Every answer cites the page it came from, code checks each citation, and it refuses when the answer isn’t there.",
    role: "Retrieval, answer checks and web app",
    tools: ["Python", "FAISS", "BM25", "Sentence Transformers", "FastAPI", "JavaScript", "pytest"],
    repository: "https://github.com/rahul2-byte/rag-document-chatbot",
    evidenceLink: "https://github.com/rahul2-byte/rag-document-chatbot/blob/main/eval/results/latest.txt",
    evidenceLabel: "Read the evaluation",
    showcaseLink: { href: "https://github.com/rahul2-byte/rag-document-chatbot/blob/main/docs/demo.mp4", label: "Watch the demo ↗" },
    problem:
      "A chatbot that answers from documents is only useful if you can trust where the answer came from. A wrong page number is worse than none, because it looks checked.",
    approach: [
      "Each question runs a keyword search and a meaning-based search over the documents. The model sees only the best passages and must cite a file and page for what it says.",
      "Code then compares every citation with the passages that were retrieved. Made-up ones are removed, and an answer with none left is refused.",
      "It is two small web apps: a chat for readers, and a console where the owner manages documents. There is no agent framework: searching, answering and checking are plain Python you can read end to end.",
    ],
    what: [
      { label: "Search", value: "bm25 + faiss, fused" },
      { label: "Citations", value: "checked in code" },
      { label: "No answer found", value: "refuses" },
      { label: "Chat", value: "streams, with page links" },
      { label: "Owner console", value: "upload · rebuild · review" },
    ],
    workflow: [
      { title: "Add documents", detail: "Upload PDF, text or Markdown files." },
      { title: "Search", detail: "Find passages by keyword and by meaning." },
      { title: "Answer", detail: "Write an answer from those passages only." },
      { title: "Check", detail: "Compare every citation with what was retrieved." },
    ],
    evidence: {
      caption: "One run of the evaluation on 11 November 2026: ten questions about three public NIST documents.",
      headings: ["Question type", "Asked", "Passed"],
      rows: [
        ["Answer is in the documents", "8", "8"],
        ["Answer is not in the documents", "2", "2"],
      ],
      note: "To pass, an answer has to cite a page I marked as correct beforehand. For the other two, the only pass is a refusal.",
    },
    artWord: "DOC Q&A",
    headline: [
      { label: "Questions passed", value: "10 / 10" },
      { label: "Correct refusals", value: "2 / 2" },
      { label: "Unit tests", value: "209" },
    ],
    cardMetric: { value: "10/10", label: "evaluation questions passed" },
    limitation:
      "This is a local demo with a very small evaluation. Passing ten questions shows that the pieces work together, not how it would do on a large or messy set of documents.",
  },
];

/** The first sentence of a project's limits, for cards. */
export function shortLimit(project: Project) {
  const end = project.limitation.indexOf(". ");
  return end === -1 ? project.limitation : project.limitation.slice(0, end + 1);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
