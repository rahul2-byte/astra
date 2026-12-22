import type { CaseStudy } from "./types";

export const finAi: CaseStudy = {
  commit: "a3bb0318d74f99045f23634baf3592f85bd72bc6",
  stats: [
    { value: "143/150", label: "terminal success", accent: true },
    { value: "45.7 s", label: "p50 latency" },
    { value: "110.3 s", label: "p95 latency" },
    { value: "9", label: "schema-defined tools" },
  ],
  accentColumn: 1,
  background: [
    "A language model will happily write a price it never looked up. In a stock report, one invented number is enough to make the whole thing useless, and it looks exactly like the real ones.",
    "So the rule in FIN-AI is simple: the model may write the words, but every number has to come from a tool, and code checks that before you see the report.",
  ],
  steps: [
    { title: "Work out which company you mean", text: "A full ticker is accepted as it is. A name is looked up on NSE and BSE. If several companies match, it asks you to pick one and never guesses.", source: "docs/architecture.md" },
    { title: "Skip the model when it isn’t needed", text: "Prices, market status and holidays go straight to the right tool through fixed rules. Other questions can go to an optional router model. If that fails or is unsure, a safe default route is used.", source: "docs/architecture.md" },
    { title: "Gather evidence, inside limits", text: "A report on one stock fetches a standard set of evidence at once. Otherwise the model picks the tools. A run gets at most 12 model rounds, 300 seconds, 128 tool calls and about 32,000 input tokens. Every tool call is checked against a schema before it runs.", source: "docs/architecture.md" },
    { title: "Do the maths in Python", text: "RSI, MACD and moving averages come from TA-Lib, and the ratios come from a fixed scanner. The model gets the results and never does the arithmetic.", source: "docs/ml-system.md" },
    { title: "Check the report three times", text: "First the format, citations and sections. Then every number against a verified fact. Then a safety review. A failed check sends its exact reasons back to the model for a limited number of fixes.", source: "docs/ml-system.md" },
    { title: "Save the run so it can be replayed", text: "Data from each provider is stored under its SHA-256 hash. A replay uses those files with no network calls, and stops if a hash doesn’t match.", source: "docs/architecture.md" },
  ],
  excerpt: {
    title: "The rule that stops invented numbers",
    note: "The model writes a marker where a number should go, and code fills in the verified value. Take the markers out, and any digit left over was made up. The report is refused.",
    source: "backend/app/core/agent_loop/publication.py#L359-L363",
    code: `    unbound_numbers = _NUMBER.findall(_FACT_MARKER.sub("", all_text))
    if unbound_numbers:
        reasons.append("numeric_claim_unbound")
    if reasons:
        raise PublicationError(reasons)`,
  },
  shots: [
    { kind: "image", src: "/images/projects/fin-ai-lookup.png", width: 1238, height: 560, alt: "FIN-AI answers a price lookup in the terminal: HDFC Bank last closed at 846.00 rupees, with a small price chart, the evidence used and a numbered source.", caption: "A quick lookup: one tool, one answer, one source." },
    { kind: "image", src: "/images/projects/fin-ai-clarification.png", width: 1238, height: 368, alt: "The user typed “bank”. FIN-AI lists HDFC Bank and ICICI Bank and asks them to pick a company.", caption: "“bank” could be two companies, so it asks." },
    { kind: "image", src: "/images/projects/fin-ai-partial.png", width: 1238, height: 330, wide: true, alt: "The end of a partial report: price history, fundamentals and technical scan are ticked, news is marked unavailable because the provider timed out, and two sources are listed.", caption: "When the news source times out, the report says so and marks itself partial. All three screens use the interface’s sample data." },
  ],
  tables: [
    {
      title: "All 150 runs, not only the good ones",
      caption: "One recorded run on 21 September 2026, with three workers.",
      headings: ["Outcome", "Result"],
      rows: [
        ["Finished", "143 / 150"],
        ["Partial report", "5 / 150"],
        ["Not enough data", "1 / 150"],
        ["Failed", "1 / 150"],
        ["Retries", "22"],
        ["Streams hit by a timeout", "6"],
      ],
      note: "This run used an earlier model and provider than the current version. The 150 cases come from 26 market snapshots, so they are not 150 independent tests.",
      source: "docs/evaluation.md",
      accentColumn: 1,
    },
    {
      title: "Where the time goes",
      caption: "Median time per part of a run, measured from the event log of the same evaluation.",
      headings: ["Part", "Median", "p90"],
      rows: [
        ["Whole run", "45.7 s", "91.7 s"],
        ["Waiting for the model", "43.7 s", "84.1 s"],
        ["Running tools", "110 ms", "1,164 ms"],
        ["Everything else", "21 ms", "33 ms"],
      ],
      note: "Almost all of the wait is the model. That is why later speed work went into fewer model calls and running tools side by side.",
      source: "perf-audit/a4-measured-timings.md",
      accentColumn: 1,
    },
  ],
  hardParts: [
    { title: "MACD was showing the wrong line", found: "The technical scan reported the MACD histogram as if it were the MACD value. The number looked plausible, so nothing failed.", did: "The line, signal and histogram are now three separate outputs. A second implementation, checked against TA-Lib, agrees to about 1e-12 on all 26 snapshots.", source: "CHANGELOG.md" },
    { title: "“Finished” is not the same as “correct”", found: "A run can end in success and still state a wrong price. The evaluation measured whether runs finished and how long they took.", did: "Added correct answers, worked out from the stored data, for 87 of the 150 cases, and a script that looks for numbers that disagree. It flags many claims, and it is a rough filter, so I don’t quote a score from it.", source: "docs/evaluation.md" },
    { title: "Using it like a real person broke it", found: "I had it tested live with 24 inputs: 8 went well, 9 partly and 7 badly. The worst fault was an old question leaking into a new one. A request for Reliance came back as a report on TCS.", did: "Wrote up every case with a suggested fix, ranked by severity. The repository does not record this fault as fixed, so treat it as open.", source: "perf-audit/a7-live-user-test.md" },
  ],
  limits: [
    "Full reports took 65 to 120 seconds in the live test, and nothing of the answer appears until the end.",
    "News is the weakest source. Sites limit or block automated requests, which turns a full report into a partial one.",
    "It runs on one machine for one person. There is no queue, shared cache or login.",
  ],
  run: {
    note: "Needs uv and a model API key in the environment. The setup section of the README lists the variables.",
    commands: `git clone https://github.com/rahul2-byte/financial-analyst-system && cd financial-analyst-system
uv sync
PYTHONPATH=backend uv run python -m finai --plain "Analyze RELIANCE.NS"`,
    source: "README.md",
  },
  receipts: [
    { claim: "143 of 150 runs finished", quote: "Terminal success 143/150 (95.3%)", source: "docs/evaluation.md" },
    { claim: "45.7 s median, 110.3 s p95", quote: "End-to-end latency 45.7 s p50, 110.3 s p95", source: "docs/evaluation.md" },
    { claim: "Finishing is not being right", quote: "a run can succeed and still state a wrong price", source: "docs/evaluation.md" },
    { claim: "150 cases from 26 snapshots", quote: "150 cases derived from 26 private-evaluation-authorized Upstox snapshots", source: "docs/evaluation.md" },
    { claim: "Indicators agree with TA-Lib", quote: "to about 1e-12 on all 26 snapshots", source: "docs/evaluation.md" },
    { claim: "Every number is tied to a fact", quote: "Fact check (every number bound to a verified fact)", source: "docs/ml-system.md" },
    { claim: "It never guesses the company", quote: "The system does not silently choose a company from an ambiguous name.", source: "docs/architecture.md" },
    { claim: "The MACD bug", quote: "the histogram was reported as the MACD value.", source: "CHANGELOG.md" },
  ],
};
