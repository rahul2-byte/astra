export type HomeMetric = {
  value: string;
  label: string;
};

export type ExpertiseArea = {
  title: string;
  description: string;
  capabilities: string[];
  iconName: "Gauge" | "Activity" | "Network" | "ServerCog";
};

export type HomeProject = {
  title: string;
  category: string;
  problem: string;
  contribution: string;
  evidence: string;
  stack: string[];
  href: string;
};

export const heroSkills = [
  "Production ML",
  "Python & SQL",
  "Telemetry Analytics",
  "Event Detection",
  "RAG & AI Agents",
  "FastAPI",
  "Docker & AWS",
  "FAISS & LightGBM",
];

export const homeMetrics: HomeMetric[] = [
  { value: "4+ years", label: "Production ML experience" },
  { value: "95%", label: "Alert accuracy maintained" },
  { value: "15%", label: "False-positive reduction" },
  { value: "30+ hrs/week", label: "Operational time reclaimed" },
];

export const expertiseAreas: ExpertiseArea[] = [
  {
    title: "Production Machine Learning",
    description:
      "Detection systems, evaluation, error analysis, false-positive reduction, and reliable operation on noisy data.",
    capabilities: ["Feature engineering", "Model evaluation", "Production monitoring", "Error analysis"],
    iconName: "Gauge",
  },
  {
    title: "Telemetry & Time-Series Analytics",
    description:
      "OBD signals, fuel analytics, missing-data detection, event detection, DBSCAN, LOESS, and SMA smoothing.",
    capabilities: ["Sensor data", "Anomaly detection", "Signal smoothing", "Data-loss detection"],
    iconName: "Activity",
  },
  {
    title: "RAG, LLMs & AI Agents",
    description:
      "Retrieval pipelines, embeddings, vector databases, LangGraph orchestration, observability, and local inference.",
    capabilities: ["LangGraph", "pgvector", "Embeddings", "llama.cpp"],
    iconName: "Network",
  },
  {
    title: "ML APIs & Deployment",
    description:
      "FastAPI services, Docker workflows, AWS serverless deployment, vector retrieval, ranking, and model integration.",
    capabilities: ["FastAPI", "Docker", "AWS Lambda", "Model serving"],
    iconName: "ServerCog",
  },
];

export const homeProjects: HomeProject[] = [
  {
    title: "FIN-AI",
    category: "Financial research tooling",
    problem:
      "Explore Indian-market financial research through a local CLI with provider-backed evidence and deterministic analysis.",
    contribution:
      "Built a bounded agent loop, provider adapters, deterministic quant tools, and CLI/TUI research flows.",
    evidence: "CLI-first prototype · financial calculations remain deterministic",
    stack: ["Python", "Pydantic", "YFinance", "Upstox", "Textual"],
    href: "/projects#fin-ai",
  },
  {
    title: "LoRA Reproduction Study",
    category: "Parameter-efficient fine-tuning",
    problem: "Measure task quality and resource use for custom LoRA against fine-tuning baselines.",
    contribution: "Implemented PyTorch adapters and evaluated RoBERTa-base on MRPC and SST-2 with saved run artifacts.",
    evidence: "27 completed runs · three-seed core comparisons · local study",
    stack: ["Python", "PyTorch", "Transformers", "RoBERTa", "CUDA"],
    href: "/projects#lora-reproduction-study",
  },
  {
    title: "Movie Recommendation System",
    category: "Recommendation Systems",
    problem:
      "Generate movie candidates from several signals, then rank them for a discovery interface.",
    contribution:
      "Implemented four retrieval sources, reciprocal-rank fusion, LightGBM reranking, and a web application.",
    evidence: "4 retrieval sources · NDCG@10 0.282 · offline evaluation",
    stack: ["Python", "Next.js", "FastAPI", "LightGBM", "AWS Lambda"],
    href: "/projects#movie-recommendation-system",
  },
];

export const experienceHighlights = [
  "Maintained approximately 95% alert accuracy.",
  "Reduced false positives by approximately 15%.",
  "Reduced support queries from approximately six to two per day.",
];

export const contactRoleGroups = [
  "Machine Learning",
  "Applied AI",
  "Generative AI",
  "LLM & RAG",
  "NLP",
  "Data Science",
];
