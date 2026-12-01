export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  tools: string[];
  repository: string;
  evidenceLink: string;
  evidenceLabel: string;
  liveDemo?: string;
  problem: string;
  approach: string[];
  workflow: { title: string; detail: string }[];
  evidence?: { caption: string; headings: string[]; rows: string[][]; note: string };
  limitation: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "fin-ai",
    number: "01",
    title: "FIN-AI",
    category: "Financial research · applied AI",
    summary: "A CLI-first research assistant for NSE and BSE equities, combining provider evidence, deterministic Python analysis, and a bounded model/tool loop.",
    role: "Independent project · CLI and research workflow",
    tools: ["Python", "Textual", "YFinance", "Upstox", "TinyFish", "Hive"],
    repository: "https://github.com/rahul2-byte/financial-analyst-system",
    evidenceLink: "https://github.com/rahul2-byte/financial-analyst-system/blob/main/README.md",
    evidenceLabel: "Project documentation",
    problem: "Financial research brings together prices, company data, news, and calculations. I wanted provider sources and the steps behind a summary to remain inspectable instead of hiding gaps behind generated prose.",
    approach: [
      "The CLI resolves an instrument, collects market, company, or news evidence through registered providers, then runs deterministic fundamental or technical calculations in Python. A bounded model/tool loop can synthesize a cited report.",
      "The supported research interface is the CLI, with Textual, plain-text, and JSON output. The separate FastAPI app currently exposes only root and health routes. Local sessions and provider snapshots support inspection and selected replay.",
    ],
    workflow: [
      { title: "Resolve the instrument", detail: "Pause for clarification when the requested symbol is ambiguous." },
      { title: "Collect evidence", detail: "Request available market, company, and news data through provider adapters." },
      { title: "Analyze", detail: "Run deterministic calculations and a limited number of model/tool turns." },
      { title: "Validate and render", detail: "Check citations and publication rules, then render to the selected CLI output." },
    ],
    limitation: "This is a local CLI prototype, not an investment product. Its repository reports no complete evaluation of financial-answer accuracy or investment performance. Provider data can be incomplete, stale, rate-limited, or unavailable. It does not place orders, and FastAPI is not a research API.",
  },
  {
    slug: "lora-reproduction",
    number: "02",
    title: "LoRA Reproduction",
    category: "Parameter-efficient fine-tuning · research engineering",
    summary: "A RoBERTa LoRA implementation and comparison across MRPC and SST-2, with three-seed core runs and saved run artifacts.",
    role: "Independent project · LoRA implementation and evaluation",
    tools: ["PyTorch", "RoBERTa", "Hugging Face", "PEFT", "CUDA", "pytest"],
    repository: "https://github.com/rahul2-byte/lora-reproduction",
    evidenceLink: "https://github.com/rahul2-byte/lora-reproduction/blob/main/docs/results.md",
    evidenceLabel: "Full results and methodology",
    problem: "Fewer trainable weights do not establish model quality. This study compares custom LoRA with full fine-tuning and a head-only baseline on two GLUE tasks.",
    approach: [
      "Low-rank adapters are applied to RoBERTa query and value projections while the base model is frozen. Tests compare merged inference with the reference PEFT implementation.",
      "The core comparison covers head-only training, full fine-tuning, and custom LoRA on MRPC and SST-2 across three seeds. A PEFT reference and eight one-seed MRPC ablations provide additional context. Results are generated from saved run artifacts.",
    ],
    workflow: [
      { title: "Pin the protocol", detail: "Fix model and data revisions; use GLUE validation for evaluation, not tuning." },
      { title: "Train baselines", detail: "Run head-only, full fine-tuning, and custom LoRA across three seeds." },
      { title: "Measure trade-offs", detail: "Record task scores, trainable parameters, memory, elapsed time, and artifact size." },
      { title: "Audit outcomes", detail: "Review saved predictions and report weak MRPC results alongside SST-2." },
    ],
    evidence: {
      caption: "Mean ± sample standard deviation across three training seeds on GLUE validation sets.",
      headings: ["Measure", "Custom LoRA", "Full fine-tuning", "Context"],
      rows: [
        ["Trainable parameters", "887,042", "124,647,170", "99.29% fewer trainable values"],
        ["Task artifact", "3.57 MB", "498.7 MB", "LoRA still requires the base model"],
        ["SST-2 accuracy", "0.9281 ± 0.0046", "0.9304 ± 0.0024", "Close in this local validation study"],
        ["MRPC accuracy", "0.6928 ± 0.0086", "0.8717 ± 0.0051", "LoRA was weak with these settings"],
        ["Peak GPU memory, MRPC", "0.92 GiB", "2.41 GiB", "One RTX 4050 laptop"],
      ],
      note: "The validation scores are not official GLUE test results. MRPC LoRA predicted positive for most examples, so F1 appears substantially better than accuracy. Three seeds on two tasks cannot establish general performance or statistical equivalence; timing and memory are hardware-specific.",
    },
    limitation: "This is a small study: two tasks, one model, three core seeds, and one laptop GPU. The extra MRPC ablations used one seed each. The measurements are not hardware-independent speedup claims, and LoRA inference still loads the base model and tokenizer.",
  },
  {
    slug: "movie-recommendation-system",
    number: "03",
    title: "Movie Recommendation System",
    category: "Recommendation systems · full-stack ML",
    summary: "A seed-based movie recommender: four retrieval methods propose candidates, reciprocal-rank fusion combines them, and LightGBM reranks the shortlist.",
    role: "Independent project · data pipeline, models, and web app",
    tools: ["Python", "PyTorch", "FAISS", "LightGBM", "FastAPI", "Next.js", "AWS Lambda"],
    repository: "https://github.com/rahul2-byte/movie-recommendation-system",
    evidenceLink: "https://github.com/rahul2-byte/movie-recommendation-system/blob/main/docs/wiki/06-evaluation-and-experiments.md",
    evidenceLabel: "Evaluation methodology",
    liveDemo: "https://movie-recommendation-system-phi-eight.vercel.app/",
    problem: "The recommender uses up to five films selected by a visitor to build a candidate list, rather than requiring a stored user profile or relying only on global popularity.",
    approach: [
      "ALS, item-graph, two-tower, and content retrievers generate candidates. Reciprocal-rank fusion combines the lists; LightGBM then ranks candidates using retrieval and popularity features. TMDB supplies display metadata.",
      "The data pipeline prepares MovieLens and TMDB data with chronological user splits. An immutable model bundle supports FastAPI serving locally or through the repository's Docker-based AWS Lambda path; a Next.js frontend handles search and selected seed films.",
      "The interface accepts mood labels, but the ranking path does not currently use them. A ranker also cannot recommend relevant items that candidate retrieval missed.",
    ],
    workflow: [
      { title: "Select seed films", detail: "Choose up to five movies from the catalog." },
      { title: "Retrieve candidates", detail: "Query ALS, item-graph, two-tower, and content models." },
      { title: "Fuse and rank", detail: "Combine retriever ranks, then apply the LightGBM ranker." },
      { title: "Return results", detail: "Enrich ranked items with TMDB details for the web experience." },
    ],
    evidence: {
      caption: "Offline ranking metrics reported by the repository for validation data.",
      headings: ["System", "NDCG@10", "MAP@10", "MRR@10"],
      rows: [
        ["Popularity baseline", "0.179199", "0.118712", "0.125135"],
        ["Reciprocal-rank fusion", "0.276502", "0.192482", "0.210940"],
        ["LightGBM reranker", "0.281976", "0.195100", "0.213656"],
      ],
      note: "These are offline validation metrics, not evidence of user satisfaction or online business impact. The separate local latency benchmark used 50 warm requests with five seed films; it excludes Lambda cold starts, API Gateway overhead, production throughput, and network conditions.",
    },
    limitation: "Offline ranking scores do not show whether people prefer the recommendations. The latency sample is small and local, not a production service-level measurement. Results depend on the candidate pool, so missed relevant films cannot be recovered by reranking.",
  },
];
