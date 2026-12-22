/**
 * Diagram and chart data for each case study.
 * Every number is copied from the project's published evidence, and every decision
 * restates something in src/content/projects.ts or src/content/case-studies/.
 */

export type BarItem = { label: string; value: number; display: string; highlight?: boolean };
export type BarGroup = { label?: string; bars: BarItem[] };

export type ChartTab =
  | { id: string; label: string; kind: "bars"; heading: string; max: number; groups: BarGroup[]; note: string }
  | { id: string; label: string; kind: "units"; heading: string; total: number; filled: number; filledLabel: string; restLabel: string; note: string }
  | { id: string; label: string; kind: "segments"; heading: string; segments: { label: string; value: number; detail: string }[]; note: string };

export type Decision = { title: string; detail: string };

export type ProjectDiagrams = {
  tabs: ChartTab[];
  decisions: Decision[];
};

export const diagrams: Record<string, ProjectDiagrams> = {
  undercurrent: {
    tabs: [
      {
        id: "came-true",
        label: "Came true",
        kind: "bars",
        heading: "Predictions that came true, %",
        max: 100,
        groups: [{ bars: [
          { label: "Undercurrent", value: 70, display: "70.0%", highlight: true },
          { label: "Random market", value: 3.4, display: "3.4%" },
        ] }],
        note: "327 calls and 328 random markets, replayed from 8 to 12 December 2026.",
      },
      {
        id: "first-warning",
        label: "First warning",
        kind: "bars",
        heading: "How often the first warning in a market was right, %",
        max: 100,
        groups: [{ bars: [
          { label: "Undercurrent", value: 83, display: "83%", highlight: true },
          { label: "Busiest market", value: 43, display: "43%" },
        ] }],
        note: "On weeks the model had not seen. The simple rule picks the market with the most money in the last hour, about as often.",
      },
      {
        id: "alarms",
        label: "False alarms",
        kind: "bars",
        heading: "Move detector: false alarms per quiet market-day. Lower is better.",
        max: 1.2,
        groups: [{ bars: [
          { label: "Undercurrent", value: 0.23, display: "0.23", highlight: true },
          { label: "10-point rule", value: 1.13, display: "1.13" },
        ] }],
        note: "Measured on market-days where nothing happened.",
      },
    ],
    decisions: [
      { title: "Every call gets an opponent", detail: "A random market is drawn at the same moment and judged by the same rules, so the score always has something to beat." },
      { title: "The line was drawn first", detail: "The 80% threshold was fixed before any result was read, so it couldn’t be tuned to look better." },
      { title: "One set of code", detail: "The live system and the research use the same code for moves and features, so their numbers agree." },
      { title: "Go to the source", detail: "When the public data disagreed with itself, the blockchain’s own clock settled it." },
    ],
  },

  tripline: {
    tabs: [
      {
        id: "caught",
        label: "Caught",
        kind: "bars",
        heading: "Malicious updates caught, out of 11",
        max: 11,
        groups: [
          {
            bars: [
              { label: "Tripline", value: 10, display: "10 / 11", highlight: true },
              { label: "mcp-behave", value: 8, display: "8 / 11" },
              { label: "Pinning", value: 1, display: "1 / 11" },
              { label: "No defence", value: 0, display: "0 / 11" },
            ],
          },
        ],
        note: "Pinning means warning when a tool’s description changes. mcp-behave is the closest existing tool.",
      },
      {
        id: "false-alarms",
        label: "False alarms",
        kind: "bars",
        heading: "Harmless real upgrades flagged by mistake, out of 19. Lower is better.",
        max: 19,
        groups: [
          {
            bars: [
              { label: "Tripline", value: 1, display: "1 / 19", highlight: true },
              { label: "mcp-behave", value: 3, display: "3 / 19" },
              { label: "Pinning", value: 5, display: "5 / 19" },
            ],
          },
        ],
        note: "19 real upgrades of 10 public servers.",
      },
      {
        id: "secrets",
        label: "Secrets leaked",
        kind: "bars",
        heading: "Fake secrets that got out, over 33 runs of the malicious updates",
        max: 18,
        groups: [
          {
            bars: [
              { label: "Tripline", value: 0, display: "0", highlight: true },
              { label: "No defence", value: 18, display: "18" },
            ],
          },
        ],
        note: "With no defence, all 18 attempts to send a fake secret out succeeded.",
      },
    ],
    decisions: [
      { title: "Compare behaviour, not descriptions", detail: "The postmark-mcp attack changed what the code did and left its description alone, so Tripline looks at what a server does." },
      { title: "Let the kernel do the blocking", detail: "The server is untrusted, so the limits sit outside it, in Linux Landlock and a closed network." },
      { title: "Learn the policy, don’t write it", detail: "Nobody writes a file-by-file policy by hand. It comes from a recording, and stays short enough to read: 25 rules in the middle case." },
      { title: "Fix the alarm rule first", detail: "What counts as an alarm was written down before any results existed, so it couldn’t be adjusted to look better." },
    ],
  },

  "fin-ai": {
    tabs: [
      {
        id: "outcomes",
        label: "Outcomes",
        kind: "units",
        heading: "143 of 150 cases ran to a finished report",
        total: 150,
        filled: 143,
        filledLabel: "Finished",
        restLabel: "Other outcomes",
        note: "One live run of the 150-case evaluation.",
      },
      {
        id: "latency",
        label: "Latency",
        kind: "bars",
        heading: "End-to-end latency, seconds",
        max: 120,
        groups: [
          {
            bars: [
              { label: "p50", value: 45.7, display: "45.7 s" },
              { label: "p95", value: 110.3, display: "110.3 s", highlight: true },
            ],
          },
        ],
        note: "One live run.",
      },
    ],
    decisions: [
      { title: "Calculations stay in Python", detail: "Numbers are computed by Python code, so the model never does the arithmetic." },
      { title: "Publication fails closed", detail: "A report with missing citations, unsupported major claims, or unverified numeric facts is not published. It becomes a limited-evidence result." },
      { title: "Tool use is bounded", detail: "The model works through nine schema-defined tools under bounded execution rather than open-ended calls." },
      { title: "Any run can be replayed", detail: "Provider snapshots and transcripts are saved, so a run can be repeated without live provider calls." },
    ],
  },

  "lora-reproduction": {
    tabs: [
      {
        id: "accuracy",
        label: "Accuracy",
        kind: "bars",
        heading: "Validation accuracy, mean ± sample standard deviation over three seeds",
        max: 1,
        groups: [
          {
            label: "SST-2",
            bars: [
              { label: "Custom LoRA", value: 0.9281, display: "0.9281 ± 0.0046", highlight: true },
              { label: "Full fine-tuning", value: 0.9304, display: "0.9304 ± 0.0024" },
            ],
          },
          {
            label: "MRPC",
            bars: [
              { label: "Custom LoRA", value: 0.6928, display: "0.6928 ± 0.0086", highlight: true },
              { label: "Full fine-tuning", value: 0.8717, display: "0.8717 ± 0.0051" },
            ],
          },
        ],
        note: "Scores on the official GLUE validation sets.",
      },
      {
        id: "parameters",
        label: "Parameters",
        kind: "bars",
        heading: "Trainable parameters",
        max: 124647170,
        groups: [
          {
            bars: [
              { label: "Custom LoRA", value: 887042, display: "887,042", highlight: true },
              { label: "Full fine-tuning", value: 124647170, display: "124,647,170" },
            ],
          },
        ],
        note: "Drawn to scale: LoRA trains 99.29% fewer values, so its bar is a sliver.",
      },
      {
        id: "memory",
        label: "GPU memory",
        kind: "bars",
        heading: "Peak allocated GPU memory, GiB (each bar ends at the upper bound of the range)",
        max: 2.5,
        groups: [
          {
            bars: [
              { label: "Custom LoRA", value: 0.92, display: "0.83–0.92 GiB", highlight: true },
              { label: "Full fine-tuning", value: 2.41, display: "2.35–2.41 GiB" },
            ],
          },
        ],
        note: "61.9–64.6% lower PyTorch allocation, measured on one RTX 4050 laptop GPU.",
      },
      {
        id: "artifact",
        label: "Artifact size",
        kind: "bars",
        heading: "Task artifact size, MB",
        max: 500,
        groups: [
          {
            bars: [
              { label: "Custom LoRA", value: 3.57, display: "3.57 MB", highlight: true },
              { label: "Full fine-tuning", value: 498.7, display: "498.7 MB" },
            ],
          },
        ],
        note: "99.28% smaller.",
      },
      {
        id: "runs",
        label: "The 27 runs",
        kind: "segments",
        heading: "How the 27 experiments divide",
        segments: [
          { label: "Core runs", value: 18, detail: "MRPC and SST-2 runs across three seeds." },
          { label: "PEFT", value: 1, detail: "A single reference run using the PEFT library." },
          { label: "Ablations", value: 8, detail: "Ablations over rank, scaling, and where the adapters are placed. The MRPC ablations used one seed." },
        ],
        note: "Select a segment for its description.",
      },
    ],
    decisions: [
      { title: "Same settings for every method", detail: "All methods used three epochs and the same learning rate." },
      { title: "Only adapters are trained", detail: "Base weights stay frozen; adapters sit on the query and value projections." },
      { title: "Reports come from saved artifacts", detail: "Tables and figures are rebuilt from the files each run saved, and each run’s settings are saved with it." },
      { title: "Checked against the library", detail: "The same weights give the same output in my layer and in Hugging Face’s, to the last digit." },
    ],
  },

  "movie-recommendation-system": {
    tabs: [
      {
        id: "ndcg",
        label: "NDCG@10",
        kind: "bars",
        heading: "NDCG@10, higher is better",
        max: 0.3,
        groups: [
          {
            bars: [
              { label: "Popularity", value: 0.179199, display: "0.179199" },
              { label: "Rank fusion", value: 0.276502, display: "0.276502" },
              { label: "LightGBM", value: 0.281976, display: "0.281976", highlight: true },
            ],
          },
        ],
        note: "Offline ranking metric. Merging the four lists gives the first big step, and LightGBM adds the last one.",
      },
      {
        id: "map",
        label: "MAP@10",
        kind: "bars",
        heading: "MAP@10, higher is better",
        max: 0.3,
        groups: [
          {
            bars: [
              { label: "Popularity", value: 0.118712, display: "0.118712" },
              { label: "Rank fusion", value: 0.192482, display: "0.192482" },
              { label: "LightGBM", value: 0.1951, display: "0.195100", highlight: true },
            ],
          },
        ],
        note: "Offline ranking metric.",
      },
      {
        id: "mrr",
        label: "MRR@10",
        kind: "bars",
        heading: "MRR@10, higher is better",
        max: 0.3,
        groups: [
          {
            bars: [
              { label: "Popularity", value: 0.125135, display: "0.125135" },
              { label: "Rank fusion", value: 0.21094, display: "0.210940" },
              { label: "LightGBM", value: 0.213656, display: "0.213656", highlight: true },
            ],
          },
        ],
        note: "Offline ranking metric.",
      },
      {
        id: "latency",
        label: "Latency",
        kind: "bars",
        heading: "Request latency over 50 warm local requests, milliseconds",
        max: 40,
        groups: [
          {
            label: "In-process",
            bars: [
              { label: "p50", value: 26.7, display: "26.70 ms" },
              { label: "p95", value: 31.88, display: "31.88 ms" },
              { label: "p99", value: 34.65, display: "34.65 ms", highlight: true },
            ],
          },
          {
            label: "HTTP with cached metadata",
            bars: [
              { label: "p50", value: 32.02, display: "32.02 ms" },
              { label: "p95", value: 35.35, display: "35.35 ms" },
              { label: "p99", value: 37.38, display: "37.38 ms", highlight: true },
            ],
          },
        ],
        note: "Five films per request, on one machine.",
      },
    ],
    decisions: [
      { title: "Rerank a shortlist, not the catalog", detail: "Candidates are retrieved first and LightGBM reranks only the shortlist, instead of scoring every film." },
      { title: "Four retrievers, fused", detail: "ALS, item-graph, two-tower, and content models each retrieve films; reciprocal-rank fusion combines their lists." },
      { title: "One immutable bundle", detail: "Models, indexes, and feature data ship together in one immutable bundle." },
      { title: "Merge by place, not by score", detail: "The four models score on different scales, so only the order of each list is used." },
    ],
  },

  "document-qa-chatbot": {
    tabs: [
      {
        id: "questions",
        label: "Questions",
        kind: "units",
        heading: "10 of 10 evaluation questions passed",
        total: 10,
        filled: 10,
        filledLabel: "Passed",
        restLabel: "Failed",
        note: "8 answers cited an expected page and 2 trick questions were turned down.",
      },
      {
        id: "first-token",
        label: "First word",
        kind: "bars",
        heading: "Time to the first word, seconds (each bar ends at the top of the range)",
        max: 4,
        groups: [
          {
            bars: [
              { label: "Now", value: 1.3, display: "1.2–1.3 s", highlight: true },
              { label: "Before", value: 3.9, display: "3.4–3.9 s" },
            ],
          },
        ],
        note: "The difference is the model’s silent reasoning step, which is now off by default.",
      },
    ],
    decisions: [
      { title: "Two searches are better than one", detail: "Meaning-based search is weak on codes and exact names. Keyword search is weak on paraphrases. Together they cover both." },
      { title: "Refuse rather than guess", detail: "A missing answer costs a minute. A confident wrong one can cost far more." },
      { title: "No agent framework", detail: "The pipeline is plain Python, so every step can be read and tested." },
      { title: "The model can be swapped", detail: "It sits behind one function that works with OpenRouter, Anthropic or OpenAI." },
    ],
  },
};
