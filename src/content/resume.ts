import { education, site } from "@/content/site";

/** The resume PDF as data, so the page, the copied text and the PDF say the same thing. **Bold** marks key facts. */
export type ResumeEntry = { title: string; note: string; href?: string; linkLabel?: string; repository?: string; bullets: string[] };

export const resume = {
  summary:
    "Applied AI / ML Engineer with **4+ years** building production vehicle-telemetry models and an internal RAG recommender. Developed fuel analytics deployed across **150,000 vehicles** and a financial research agent with bounded tool execution, evidence checks, and replayable evaluation.",
  skills: [
    { title: "Generative AI / LLMs", items: "LLM workflows, RAG, LangGraph, tool calling, structured outputs, LoRA / parameter-efficient fine-tuning" },
    { title: "ML / NLP", items: "PyTorch, TensorFlow/Keras, Hugging Face Transformers / PEFT, scikit-learn, LightGBM, sentence-transformers" },
    { title: "Retrieval", items: "Embeddings, semantic search, pgvector, Maximal Marginal Relevance (MMR) reranking" },
    { title: "Backend & Data", items: "Python, SQL, FastAPI, REST APIs, PostgreSQL, RabbitMQ" },
    { title: "MLOps & Cloud", items: "Docker, AWS, MLflow, OpenTelemetry, GitHub Actions (CI/CD), Git" },
  ],
  job: { title: "Machine Learning Engineer", company: "Intangles", place: "Pune, India", dates: "Apr 2022 – Present", start: "2022-04" },
  work: [
    {
      title: "Spec Tag Recommender",
      note: "Internal vehicle-tag recommendations",
      bullets: [
        "Engineered a production **RAG recommender** proposing 4–5 vehicle tags per request; users retained at least one suggestion on **97% of approximately 10,500 first requests** over three months. End-to-end p95 latency, including Bedrock inference, stayed **under one second**.",
        "Implemented the recommendation workflow in **LangGraph** and served it through **FastAPI**; retrieved historical manually assigned vehicle tags using sentence-transformer embeddings, a **PyTorch** projection network, and **pgvector**, with confidence tiers and MMR reranking.",
        "Built **RabbitMQ** recommendation and embedding consumers; added JSON parsing, type coercion, and deterministic checks to validate model-generated tags before team review.",
      ],
    },
    {
      title: "Fuel Analytics",
      note: "Customer-facing detection and volume estimation",
      bullets: [
        "Developed customer-facing fuel analytics across **150,000 vehicles** and approximately **530,000 refill events monthly**, extending DBSCAN/LOESS detection on OBD telemetry.",
        "Reduced monthly theft-alert volume by **15%**, from **7,500 to 6,375 alerts**, after applying moving-average smoothing to fuel-level signals; evaluated matched three-month periods and reviewed customer/account-manager feedback.",
        "Built refill-volume estimation with accuracy within **±5% per eligible event** versus customer-entered filling logs; excluded events with missing logs, bad sensor readings, outliers, or failed estimates.",
        "Built **sub-threshold detection** for small thefts and refills missed by existing threshold logic and sensor limitations.",
      ],
    },
    {
      title: "EV Battery Coolant Temperature",
      note: "Team-based inference development",
      bullets: [
        "Prepared irregular OBD/CAN telemetry and built ambient-temperature features for an existing **TensorFlow/Keras LSTM** coolant-temperature inference pipeline, producing contextual and forecast health states.",
        "Added physical-bound checks, output clipping, and deterministic fallbacks for missing inputs or degraded inference.",
      ],
    },
  ] as ResumeEntry[],
  projects: [
    {
      title: "FIN-AI",
      note: "CLI Financial Research Agent",
      href: "/projects/fin-ai",
      repository: "https://github.com/rahul2-byte/financial-analyst-system",
      bullets: [
        "Built a CLI-first NSE/BSE research agent with deterministic lookup routes and bounded LLM tool execution across **nine schema-defined tools**; kept financial calculations in Python rather than LLM-generated arithmetic.",
        "Implemented **fail-closed report-publication checks** for missing citations, unsupported major claims, and numeric facts without verified data; return limited-evidence results when checks fail.",
        "Built a **150-case live/replay evaluation**; one live run recorded **143/150 terminal successes (95.3%)** and **45.7s p50 / 110.3s p95** end-to-end latency; terminal success measures execution, not answer accuracy.",
        "Added provider snapshots and transcripts to inspect tool decisions and replay failures without live provider calls.",
      ],
    },
    {
      title: "LoRA Reproduction & Parameter-Efficient RoBERTa Fine-Tuning Study",
      note: "",
      href: "/projects/lora-reproduction",
      repository: "https://github.com/rahul2-byte/lora-reproduction",
      bullets: [
        "Implemented and tested custom **PyTorch** LoRA adapters for RoBERTa query/value projections, including frozen base weights, rank/alpha scaling, adapter dropout, paper-style initialization, safe module injection, and merged inference export.",
        "Designed a reproducible **27-run** GLUE study: **18 core runs** across MRPC/SST-2 and three seeds, one **PEFT** reference run, and eight rank, scaling, and module-placement ablations.",
        "On one **RTX 4050** benchmark, reduced trainable parameters from **124.6M to 887K (99.29%)**, task artifacts from **498.7 MB to 3.57 MB (99.28%)**, and PyTorch peak allocated GPU memory by **61.9–64.6%** versus full fine-tuning.",
        "Across three seeds, achieved **92.81% ± 0.46%** SST-2 validation accuracy versus **93.04% ± 0.24%** for full fine-tuning; documented MRPC accuracy of **69.28% ± 0.86% vs. 87.17% ± 0.51%** and validated PEFT forward parity.",
      ],
    },
  ] as ResumeEntry[],
  /** The home page printout: what a recruiter asks first. */
  short: [
    { label: "Now", value: "Machine Learning Engineer at Intangles" },
    { label: "Since", value: "April 2022, 4+ years" },
    { label: "Based in", value: site.location },
    { label: "Builds", value: "RAG and LLM workflows, vehicle-telemetry models, recommenders" },
    { label: "Reach", value: "Fuel analytics across 150,000 vehicles" },
    { label: "Proof", value: "97% of about 10,500 tag requests kept a suggestion" },
    { label: "Studied", value: `${education.degree}, ${education.school}` },
  ],
};

const plain = (text: string) => text.replace(/\*\*/g, "");

/** Plain text for application forms and applicant-tracking systems. */
export function resumeText() {
  const entry = ({ title, note, repository, bullets }: ResumeEntry) =>
    [note ? `${title} | ${note}` : title, ...(repository ? [repository] : []), ...bullets.map((b) => `- ${plain(b)}`)].join("\n");
  const { job } = resume;
  return [
    [site.name, site.title, `${site.location} | ${site.phone} | ${site.email}`, site.linkedin, site.github].join("\n"),
    `PROFESSIONAL SUMMARY\n${plain(resume.summary)}`,
    `TECHNICAL SKILLS\n${resume.skills.map(({ title, items }) => `${title}: ${items}`).join("\n")}`,
    `PROFESSIONAL EXPERIENCE\n${job.company} | ${job.title} | ${job.dates}\n${job.place}\n\n${resume.work.map(entry).join("\n\n")}`,
    `AI / MACHINE LEARNING PROJECTS\n${resume.projects.map(entry).join("\n\n")}`,
    `EDUCATION\n${education.degree} | ${education.dates}\n${education.school}, ${education.place}`,
  ].join("\n\n");
}
