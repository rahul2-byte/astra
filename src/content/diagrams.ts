/**
 * Diagram and chart data for each case study.
 * Every number is copied from the project's published evidence, and every flow step or decision
 * restates something in src/content/projects.ts or src/content/case-studies/.
 */

export type FlowNode = { label: string; detail: string };
export type FlowStage = { caption?: string; nodes: FlowNode[] };
export type Flow = { title: string; intro: string; stages: FlowStage[] };

export type BarItem = { label: string; value: number; display: string; highlight?: boolean };
export type BarGroup = { label?: string; bars: BarItem[] };

export type ChartTab =
  | { id: string; label: string; kind: "bars"; heading: string; max: number; groups: BarGroup[]; note: string }
  | { id: string; label: string; kind: "units"; heading: string; total: number; filled: number; filledLabel: string; restLabel: string; note: string }
  | { id: string; label: string; kind: "segments"; heading: string; segments: { label: string; value: number; detail: string }[]; note: string };

export type Decision = { title: string; detail: string };

export type ProjectDiagrams = {
  flows: Flow[];
  tabs: ChartTab[];
  decisions: Decision[];
};

export const diagrams: Record<string, ProjectDiagrams> = {
  tripline: {
    flows: [
      {
        title: "From a trusted version to a checked update",
        intro: "Select a step to see what it does. The last step has two possible outcomes.",
        stages: [
          { nodes: [{ label: "Trusted version", detail: "The server version you already use, taken from npm or PyPI. Its install scripts never run." }] },
          { nodes: [{ label: "Record", detail: "It runs once in a sealed Docker container while strace and a fake network record what it does." }] },
          { nodes: [{ label: "Policy", detail: "The recording becomes a policy file: allowed files, programs, hosts, ports and variables." }] },
          { nodes: [{ label: "Run the update", detail: "The new version runs under the old version’s policy, with fake secrets planted for it to find." }] },
          { nodes: [{ label: "Compare", detail: "New behaviour is ranked by severity, with evidence and whether it was blocked." }] },
          {
            caption: "Outcome",
            nodes: [
              { label: "Nothing new", detail: "The update does what the old version did. The command exits with 0." },
              { label: "Stop and look", detail: "Something of medium severity or higher turned up. The command exits with 1, so a build can stop." },
            ],
          },
        ],
      },
    ],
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
        note: "The one false alarm was an upgrade of mcp-server-fetch, flagged for starting its own copy of Python.",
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
    flows: [
      {
        title: "From a stock request to a report",
        intro: "Select a step to see what it does. The last step has two possible outcomes.",
        stages: [
          { nodes: [{ label: "Stock request", detail: "A request for an NSE/BSE stock arrives at the command-line interface." }] },
          { nodes: [{ label: "Lookup routes", detail: "The stock request is resolved through deterministic lookup routes." }] },
          { nodes: [{ label: "Tool execution", detail: "A report on one stock fetches a standard set of evidence. For other questions the model picks from nine tools, within limits." }] },
          { nodes: [{ label: "Python calculations", detail: "The financial calculations are done in Python code, not by the model." }] },
          { nodes: [{ label: "Evidence checks", detail: "Fail-closed publication checks reject reports with missing citations, unsupported major claims, or numeric facts without verified data." }] },
          {
            caption: "Outcome",
            nodes: [
              { label: "Report", detail: "A report that passes every publication check is returned." },
              { label: "Limited-evidence result", detail: "When a check fails, the system returns a limited-evidence result instead of a polished report." },
            ],
          },
        ],
      },
      {
        title: "How runs are evaluated and replayed",
        intro: "Evaluation can run against live providers or against recorded data.",
        stages: [
          { nodes: [{ label: "Live run", detail: "The evaluation includes live runs against data providers." }] },
          { nodes: [{ label: "Snapshots and transcripts", detail: "Provider snapshots and transcripts are used to inspect tool decisions." }] },
          { nodes: [{ label: "Replay", detail: "Failures can be replayed without live provider calls." }] },
          { nodes: [{ label: "150-case evaluation", detail: "The live/replay evaluation covers 150 cases and measures execution outcomes and latency, not answer accuracy." }] },
        ],
      },
    ],
    tabs: [
      {
        id: "outcomes",
        label: "Outcomes",
        kind: "units",
        heading: "143 of 150 cases ended in terminal success",
        total: 150,
        filled: 143,
        filledLabel: "Terminal success",
        restLabel: "Not a terminal success",
        note: "One live run of the 150-case evaluation. Terminal success measures execution, not answer accuracy.",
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
        note: "One live run. The tail (p95) is more than twice the median.",
      },
    ],
    decisions: [
      { title: "Calculations stay in Python", detail: "Numbers are computed by Python code, so the model never does the arithmetic." },
      { title: "Publication fails closed", detail: "A report with missing citations, unsupported major claims, or unverified numeric facts is not published. It becomes a limited-evidence result." },
      { title: "Tool use is bounded", detail: "The model works through nine schema-defined tools under bounded execution rather than open-ended calls." },
      { title: "Failures can be replayed", detail: "Provider snapshots and transcripts let a failing case be replayed without live provider calls." },
    ],
  },

  "lora-reproduction": {
    flows: [
      {
        title: "How the study was run",
        intro: "Select a step to see what it does. Three methods are trained in parallel under the same protocol.",
        stages: [
          { nodes: [{ label: "Pin the protocol", detail: "Model and data revisions are pinned. GLUE validation sets are used only for evaluation, not for tuning." }] },
          {
            caption: "In parallel",
            nodes: [
              { label: "Head-only", detail: "Only the classifier head is trained. This is the baseline." },
              { label: "Full fine-tuning", detail: "Every RoBERTa parameter is trained: 124,647,170 trainable parameters." },
              { label: "LoRA", detail: "Frozen base weights with low-rank adapters: 887,042 trainable parameters." },
            ],
          },
          { nodes: [{ label: "Three seeds", detail: "Each method is run across three seeds on MRPC and SST-2 and reported as mean ± sample standard deviation." }] },
          { nodes: [{ label: "Record the costs", detail: "Scores, trainable parameters, GPU memory, run time, and artifact size are tracked for every run." }] },
          { nodes: [{ label: "Report the results", detail: "Reports come from saved run artifacts, including the weak MRPC scores." }] },
        ],
      },
      {
        title: "Inside a LoRA adapter",
        intro: "How the custom PyTorch adapters are built and checked.",
        stages: [
          { nodes: [{ label: "Frozen base weights", detail: "RoBERTa's original weights are not updated during LoRA training." }] },
          { nodes: [{ label: "Adapter injection", detail: "Adapters are injected into the query and value projections using safe module injection." }] },
          { nodes: [{ label: "Rank and scaling", detail: "Rank/alpha scaling, adapter dropout, and paper-style initialization control the adapter's behavior." }] },
          { nodes: [{ label: "Merged export", detail: "Adapters can be merged into the base model for inference. The base model and tokenizer are still required." }] },
          { nodes: [{ label: "Parity tests", detail: "Tests validate forward parity with PEFT." }] },
        ],
      },
    ],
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
        note: "SST-2 stayed close to full fine-tuning. MRPC was weak under the shared settings. Validation-set results only; they should not be read as GLUE test results.",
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
        note: "99.28% smaller. The base RoBERTa model is still needed for LoRA inference.",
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
      { title: "Weak results are reported", detail: "LoRA's MRPC scores are weak and its predictions skewed positive, so F1 alone would overstate performance. Accuracy is shown alongside it." },
    ],
  },

  "movie-recommendation-system": {
    flows: [
      {
        title: "From five films to a ranked list",
        intro: "Select a step to see what it does. Four retrieval models run in parallel.",
        stages: [
          { nodes: [{ label: "Seed films", detail: "Someone searches the catalog and picks up to five films. No account is needed." }] },
          {
            caption: "In parallel",
            nodes: [
              { label: "ALS", detail: "An ALS model retrieves candidate films." },
              { label: "Item graph", detail: "An item-graph model retrieves candidate films." },
              { label: "Two-tower", detail: "A two-tower model retrieves candidate films." },
              { label: "Content", detail: "A content model retrieves candidate films." },
            ],
          },
          { nodes: [{ label: "Rank fusion", detail: "Reciprocal-rank fusion combines the four candidate lists into one shortlist." }] },
          { nodes: [{ label: "LightGBM rerank", detail: "LightGBM reranks the shortlist instead of scoring the full catalog." }] },
          { nodes: [{ label: "Recommendations", detail: "TMDB details are added and FastAPI returns the recommendations to the interface." }] },
        ],
      },
      {
        title: "How it is built and shipped",
        intro: "Everything the service needs ships together.",
        stages: [
          { nodes: [{ label: "MovieLens and TMDB", detail: "MovieLens and TMDB data feed the pipeline." }] },
          { nodes: [{ label: "Train models", detail: "ALS, item-graph, two-tower, and content models retrieve films, and LightGBM reranks the shortlist." }] },
          { nodes: [{ label: "Immutable bundle", detail: "Models, indexes, and feature data ship in one immutable bundle." }] },
          { nodes: [{ label: "FastAPI", detail: "FastAPI serves requests locally or in Docker on AWS Lambda." }] },
          { nodes: [{ label: "Next.js interface", detail: "The interface lets people search, choose up to five films, and review recommendations." }] },
        ],
      },
    ],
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
        note: "Offline ranking metric. Fusion accounts for most of the gain over popularity; LightGBM adds a smaller one.",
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
        note: "Five seed films per request. These figures do not include Lambda cold starts or production network overhead.",
      },
    ],
    decisions: [
      { title: "Rerank a shortlist, not the catalog", detail: "Candidates are retrieved first and LightGBM reranks only the shortlist, instead of scoring every film." },
      { title: "Four retrievers, fused", detail: "ALS, item-graph, two-tower, and content models each retrieve films; reciprocal-rank fusion combines their lists." },
      { title: "One immutable bundle", detail: "Models, indexes, and feature data ship together in one immutable bundle." },
      { title: "Mood labels are not ranking signals", detail: "The interface shows mood labels, but they do not affect ranking yet. Recommendations use only the selected films." },
      { title: "The ranker cannot add what retrieval missed", detail: "Reranking only reorders the shortlist, so a film the retrieval stage missed cannot be surfaced." },
    ],
  },

  "document-qa-chatbot": {
    flows: [
      {
        title: "From a question to a cited answer",
        intro: "Select a step to see what it does. Two searches run for every question.",
        stages: [
          { nodes: [{ label: "Question", detail: "A follow-up is first rewritten so it makes sense alone. Greetings and obvious prompt injections get a built-in reply and never reach the model." }] },
          {
            caption: "Two searches",
            nodes: [
              { label: "Keyword search", detail: "BM25 finds exact terms, such as the category code RC.RP." },
              { label: "Meaning search", detail: "Embeddings in a FAISS index find passages that say the same thing in other words." },
            ],
          },
          { nodes: [{ label: "Merge", detail: "The lists are merged by position. The best 8 passages go on, or 4 for a brief answer." }] },
          { nodes: [{ label: "Write", detail: "The model answers from those passages only and cites a file and page." }] },
          { nodes: [{ label: "Check citations", detail: "Code compares each citation with the passages retrieved and removes any that don’t match." }] },
          {
            caption: "Outcome",
            nodes: [
              { label: "Cited answer", detail: "At least one citation is valid. Each one opens the PDF at that page." },
              { label: "Refusal", detail: "No valid citation, or nothing found: it says it couldn’t find this in the documents." },
            ],
          },
        ],
      },
    ],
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
        note: "8 answers cited an expected page and 2 trap questions were refused. One run, ten questions.",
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
