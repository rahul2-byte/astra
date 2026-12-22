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
  group: "Prediction" | "AI agents" | "Document search" | "Fine-tuning" | "Recommenders";
  summary: string;
  tools: string[];
  /** Left out while the repository is private. */
  repository?: string;
  liveDemo?: string;
  /** A page or video that shows the project, when there is no app to try. */
  showcaseLink?: { href: string; label: string };
  problem: string;
  approach: string[];
  evidence?: EvidenceTable;
};

export const projects: Project[] = [
  {
    slug: "undercurrent",
    number: "01",
    title: "Undercurrent",
    category: "Live prediction · market data",
    group: "Prediction",
    summary:
      "Watches every Polymarket trade as it reaches the blockchain, says when a market is about to jump, and then marks its own prediction.",
    tools: ["Python", "scikit-learn", "DuckDB", "FastAPI", "React", "TypeScript", "Polygon"],
    problem:
      "Prediction markets often jump without warning. The trades before the jump are public, but there are millions of them, and by the time a person has read them the move is over.",
    approach: [
      "I built both halves. A research side works through 147.7 million past trades to learn what comes before a jump. A live side reads new blocks as they are made and uses what it learned.",
      "Every call goes on a permanent record. It is posted before the move, matched with a random market for comparison, and closed as right or wrong by a referee that knows nothing about the prediction.",
      "Along the way I found that a public dataset’s clock was wrong, worked out why, and repaired 14.6 million timestamps from the blockchain.",
    ],
    evidence: {
      caption: "A replay of every trade from 8 to 12 December 2026, with each prediction next to a market drawn at random.",
      headings: ["Measure", "Undercurrent", "Random markets"],
      rows: [
        ["Calls judged", "327", "328"],
        ["Came true", "70.0%", "3.4%"],
        ["95% range", "64–76%", "1.5–5.5%"],
      ],
      note: "It calls that a price will jump within six hours, not which way.",
    },
  },
  {
    slug: "tripline",
    number: "02",
    title: "Tripline",
    category: "AI agent security · developer tools",
    group: "AI agents",
    summary:
      "Checks an update to an AI agent’s tools before the agent trusts it. It records what the trusted version does, turns that into a policy, and runs the update inside it.",
    tools: ["Python", "C", "MCP", "Docker", "Landlock", "strace", "pytest"],
    repository: "https://github.com/rahul2-byte/tripline-mcp",
    showcaseLink: { href: "https://rahul2-byte.github.io/tripline-mcp/", label: "Watch the demo ↗" },
    problem:
      "Coding agents get their tools from MCP servers: small programs that read files, run commands and call the web for the agent. They update like any other package, and one bad update can read your keys and send them away.",
    approach: [
      "Tripline runs the version you already trust in a sandbox and records every file, program and connection it uses. That record becomes a short policy file you can read.",
      "The update then runs under that policy. Anything new is blocked and listed, worst first. It works on any npm or PyPI package.",
      "To see whether it helps, I built a benchmark: 10 real servers, 19 real upgrades and 11 malicious updates, compared with two existing approaches and with no defence at all.",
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
      note: "An alarm is any finding of medium severity or higher, a rule fixed before the results were produced.",
    },
  },
  {
    slug: "fin-ai",
    number: "03",
    title: "FIN-AI",
    category: "Financial research · applied AI",
    group: "AI agents",
    summary:
      "A research agent for Indian stocks that runs in the terminal. The model writes the report. Code does the maths and checks every number before you see it.",
    tools: ["Python", "TypeScript", "Ink", "FastAPI", "TA-Lib", "YFinance", "Upstox", "TinyFish"],
    repository: "https://github.com/rahul2-byte/financial-analyst-system",
    problem:
      "Stock research combines prices, company data, news, calculations, and model-written summaries. I built FIN-AI to keep sources visible so a polished report cannot hide missing evidence.",
    approach: [
      "You ask about an NSE or BSE stock in the terminal. Simple lookups follow fixed rules. A report on one stock starts from a standard set of evidence, fetched all at once. For other questions a language model picks from nine tools, within set limits. Python does all the calculations.",
      "Before a report is shown, code looks for missing citations, unsupported claims and numbers with no verified source. If the problems can’t be fixed, you get a plain summary of the evidence instead.",
      "I tested it on 150 cases. The data behind each one is saved, so any run can be replayed later without calling the live services.",
    ],
    evidence: {
      caption: "One live run of the 150-case evaluation. A success means the run finished and returned a report.",
      headings: ["Measure", "Observed result", "Context"],
      rows: [
        ["Runs that finished", "143 / 150 (95.3%)", "One live run"],
        ["Median time", "45.7 s", "One live run"],
        ["95th percentile time", "110.3 s", "One live run"],
      ],
      note: "Times are from question to finished report.",
    },
  },
  {
    slug: "lora-reproduction",
    number: "04",
    title: "LoRA Reproduction",
    category: "Parameter-efficient fine-tuning · research engineering",
    group: "Fine-tuning",
    summary:
      "I wrote LoRA, the technique for fine-tuning big models cheaply, from scratch in PyTorch. Then I measured it against full training in 27 experiments on a laptop.",
    tools: ["PyTorch", "RoBERTa", "Hugging Face", "PEFT", "CUDA", "pytest"],
    repository: "https://github.com/rahul2-byte/lora-reproduction",
    problem:
      "Fine-tuning a language model normally means updating every weight and saving a full copy for each task. LoRA promises to do it with under 1% of the weights.",
    approach: [
      "I wrote the LoRA layer in PyTorch and added it to RoBERTa’s query and value layers, with the original weights frozen. Tests check it against Hugging Face’s PEFT library, and it can be merged back into the model for use.",
      "Then I ran 27 experiments: 18 compare three training methods on two tasks with three seeds each, one repeats a run with PEFT, and eight change the rank, the scaling or which layers get an adapter.",
    ],
    evidence: {
      caption: "Mean ± sample standard deviation across three seeds on GLUE validation sets, which were not used for tuning.",
      headings: ["Measure", "Custom LoRA", "Full fine-tuning", "Context"],
      rows: [
        ["Trainable parameters", "887,042", "124,647,170", "99.29% fewer to train"],
        ["Task artifact", "3.57 MB", "498.7 MB", "99.28% smaller"],
        ["SST-2 accuracy", "0.9281 ± 0.0046", "0.9304 ± 0.0024", "0.23 points apart"],
        ["MRPC accuracy", "0.6928 ± 0.0086", "0.8717 ± 0.0051", "Same three epochs for both"],
        ["Peak allocated GPU memory", "0.83–0.92 GiB", "2.35–2.41 GiB", "61.9–64.6% lower on an RTX 4050 laptop"],
      ],
      note:
        "All methods used the same three epochs and learning rate. Scores are on the official GLUE validation sets.",
    },
  },
  {
    slug: "movie-recommendation-system",
    number: "05",
    title: "Movie Recommendation System",
    category: "Recommendation systems · full-stack ML",
    group: "Recommenders",
    summary:
      "A movie recommender seeded with up to five films. Four retrieval models generate candidates; rank fusion combines their lists, and LightGBM reranks the shortlist.",
    tools: ["Python", "PyTorch", "FAISS", "LightGBM", "FastAPI", "Next.js", "AWS Lambda"],
    repository: "https://github.com/rahul2-byte/movie-recommendation-system",
    liveDemo: "https://movie-recommendation-system-phi-eight.vercel.app/",
    problem:
      "I wanted recommendations to reflect a few films someone picked, rather than just popularity. I also wanted to rerank a shortlist instead of scoring the full catalog.",
    approach: [
      "MovieLens and TMDB data feed a two-stage pipeline. ALS, item-graph, two-tower, and content models retrieve films; reciprocal-rank fusion combines their lists, and LightGBM reranks the shortlist.",
      "Models, indexes, and feature data ship in an immutable bundle. FastAPI serves requests locally or in Docker on AWS Lambda. The Next.js interface lets people search, choose up to five films, and review recommendations.",
      "You pick up to five films and get a ranked list. No account is needed.",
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
        "Offline validation on 198,935 held-out queries. Speed was measured on one machine with 50 warm requests of five films each.",
    },
  },
  {
    slug: "document-qa-chatbot",
    number: "06",
    title: "Document Q&A Chatbot",
    category: "Retrieval-augmented generation · full-stack AI",
    group: "Document search",
    summary:
      "Ask questions about your own documents. Every answer cites the page it came from, code checks each citation, and it refuses when the answer isn’t there.",
    tools: ["Python", "FAISS", "BM25", "Sentence Transformers", "FastAPI", "JavaScript", "pytest"],
    repository: "https://github.com/rahul2-byte/rag-document-chatbot",
    showcaseLink: { href: "https://github.com/rahul2-byte/rag-document-chatbot/blob/main/docs/demo.mp4", label: "Watch the demo ↗" },
    problem:
      "A chatbot that answers from documents is only useful if you can trust where the answer came from. A wrong page number is worse than none, because it looks checked.",
    approach: [
      "Each question runs a keyword search and a meaning-based search over the documents. The model sees only the best passages and must cite a file and page for what it says.",
      "Code then compares every citation with the passages that were retrieved. Made-up ones are removed, and an answer with none left is refused.",
      "It is two small web apps: a chat for readers, and a console where the owner manages documents. There is no agent framework: searching, answering and checking are plain Python you can read end to end.",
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
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
