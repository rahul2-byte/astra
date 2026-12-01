import type { ProjectArticleCaseStudy } from "@/content/project-article";

export const finAiCaseStudy: ProjectArticleCaseStudy = {
  meta: {
    title: "FIN-AI",
    summary: "A CLI-first financial research assistant that combines market and news providers with deterministic calculations and a bounded model/tool loop.",
    category: "Applied AI · evidence-grounded research",
    role: "Independent project",
    status: "Local research workflow",
    stack: ["Python", "Textual", "FastAPI health surface", "Hive", "YFinance", "Upstox", "TinyFish"],
  },
  toc: [
    { id: "summary", label: "Summary" },
    { id: "problem", label: "Problem and scope" },
    { id: "contribution", label: "Contribution" },
    { id: "system-overview", label: "System overview" },
    { id: "data-evidence", label: "Provider evidence" },
    { id: "api-ux", label: "Interfaces" },
    { id: "evaluation", label: "Evaluation status" },
    { id: "limitations", label: "Limitations" },
    { id: "decisions", label: "Design decisions" },
    { id: "skills", label: "Implemented capabilities" },
  ],
  resources: [{ label: "View source on GitHub", href: "https://github.com/rahul2-byte/financial-analyst-system", description: "Current CLI-first implementation, research runtime, and evaluation tooling" }],
  facts: [
    { value: "CLI-first", label: "Supported research interface" },
    { value: "Deterministic", label: "Financial calculations" },
    { value: "No orders", label: "No trade execution path" },
  ],
  sections: [
    {
      id: "summary", eyebrow: "Project summary", title: "Research runs through a bounded, inspectable tool loop",
      paragraphs: [
        "FIN-AI is a CLI-first research assistant for NSE/BSE equities. A request can resolve an instrument, collect market and news evidence, run deterministic analysis, and synthesize a cited answer or structured report.",
        "The current repository uses a bounded model/tool loop with provider and data adapters. The main interface is Textual/plain/JSON CLI output; the small FastAPI app exposes root and health routes only.",
      ],
      callout: { title: "Scope", body: "This is an independent research tool. It does not place orders or provide personalized investment advice." },
    },
    {
      id: "problem", eyebrow: "Problem and scope", title: "Make evidence gaps and calculation boundaries visible",
      paragraphs: ["Financial research can combine price and fundamentals data, news, and quantitative calculations. The application needs to keep provider evidence inspectable and prevent unsupported major claims from being published."],
      bullets: [
        "Clarify ambiguous instruments rather than guessing.",
        "Use provider results as evidence and retain source provenance.",
        "Keep technical indicators and risk calculations in deterministic Python code.",
      ],
    },
    {
      id: "contribution", eyebrow: "My contribution", title: "Built the research workflow and its evidence controls",
      paragraphs: ["The implementation adds a CLI-first, human-in-the-loop flow around streamed model events, registered financial tools, deterministic calculations, and report publication. Evidence and claim-traceability gates reject missing provenance, unsupported major claims, and unresolved contradictions before publication."],
      bullets: [
        "Added clarification and plan-approval steps for requests that need user input.",
        "Implemented persistent local session artifacts, provider retry/request-budget controls, and structured audit events.",
        "Kept market calculations separate from model synthesis.",
      ],
    },
    {
      id: "data-evidence", eyebrow: "Provider evidence", title: "Adapters supply current research inputs",
      paragraphs: ["YFinance supplies market data by default. Upstox is an optional provider for supported paths. TinyFish powers news search and extraction. Current-run evidence moves through the tool loop; there is no persistent RAG index or financial-document corpus."],
      callout: { title: "Data boundary", body: "Provider coverage, freshness, rate limits, and availability remain external dependencies. Retrieved evidence is not itself proof that a final interpretation is correct." },
    },
    {
      id: "api-ux", eyebrow: "Interfaces", title: "CLI is the supported research surface",
      paragraphs: ["The CLI supports Textual, plain, and JSON output modes. The FastAPI application is limited to root and health endpoints; it is not a research API or an SSE gateway."],
    },
    {
      id: "evaluation", eyebrow: "Evaluation", title: "Evaluation tooling exists; financial-answer accuracy is unverified",
      paragraphs: ["The repository includes synthetic contract checks, replay/live operational runs, deterministic provider checks, semantic judging, and offline experiments. The current project documentation reports no complete trustworthy financial-answer accuracy or investment-performance result."],
      callout: { title: "How to read the evidence", body: "Operational success and synthetic checks validate software behavior. They do not establish answer correctness, market-data completeness, or investment performance." },
    },
    {
      id: "limitations", eyebrow: "Limitations", title: "Operational and evaluation limits remain explicit",
      paragraphs: ["This portfolio describes the code-backed local workflow, not a production financial-advice service. Provider data can be incomplete, stale, rate-limited, or unavailable. No measured investment-performance claim is made."],
    },
  ],
  systemOverview: {
    id: "system-overview", eyebrow: "System overview", title: "Provider evidence passes through bounded tools and deterministic analysis", evidence: "Current repository architecture",
    paragraphs: ["The research runner routes a request through policy and a bounded AgentLoop. The loop calls registered data/news tools and deterministic quant functions, then publishes a result with source and claim checks."],
  },
  workflow: {
    id: "request-workflow", eyebrow: "Request workflow", title: "Resolve, retrieve, calculate, and publish with traceable evidence",
    paragraphs: ["The runtime streams research events into the selected CLI renderer and stores local session artifacts. Provider snapshots and replay modes support deterministic inspection when configured."],
  },
  flows: [
    { title: "Evidence-grounded research flow", caption: "A simplified view of the repository's current CLI research path.", lanes: [{ label: "Research", steps: [{ title: "Resolve", detail: "Clarify or normalize the requested instrument" }, { title: "Retrieve", detail: "Market, fundamentals, and dated news providers" }, { title: "Analyze", detail: "Deterministic calculations and bounded tool/model steps" }, { title: "Publish", detail: "Check provenance and major-claim support" }] }] },
  ],
  tables: {
    api: { title: "Application surfaces", caption: "The HTTP service is intentionally small; research runs use the CLI.", columns: ["Surface", "Purpose", "Boundary"], rows: [{ Surface: "CLI", Purpose: "Supported research workflow", Boundary: "Local operator interface" }, { Surface: "FastAPI", Purpose: "Root and health endpoints", Boundary: "Not a research API or SSE gateway" }] },
    decisions: { title: "Architecture decisions", caption: "Choices verified against the current repository documentation.", columns: ["Decision", "Reason", "Limit"], rows: [{ Decision: "Deterministic financial calculations", Reason: "Keep ratios and indicators inspectable", Limit: "Does not validate input provider quality" }, { Decision: "Bounded model/tool loop", Reason: "Constrain research work and preserve control", Limit: "Does not establish answer quality" }, { Decision: "Local artifacts and replay", Reason: "Support inspection and repeatable local runs", Limit: "Local storage needs operator protection" }] },
    skills: { title: "Implemented capabilities", caption: "Capabilities supported by the linked repository and current project summary.", columns: ["Capability", "Evidence"], rows: [{ Capability: "Financial data tools", Evidence: "YFinance and optional Upstox adapters" }, { Capability: "News research", Evidence: "TinyFish search and extraction pipeline" }, { Capability: "Evidence controls", Evidence: "Provenance and major-claim publication gates" }, { Capability: "Deterministic analysis", Evidence: "Python quantitative functions outside model output" }] },
  },
};
