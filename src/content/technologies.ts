/** Work a skill can be traced to. Every link restates something in experience.ts, projects.ts or the resume. */
export const workAreas = [
  { id: "spec-tag", label: "Spec Tag recommender", href: "/#spec-tag" },
  { id: "fuel-analytics", label: "Fuel Analytics", href: "/#fuel-analytics" },
  { id: "ev-coolant", label: "EV coolant temperature", href: "/#ev-coolant" },
  { id: "fin-ai", label: "FIN-AI", href: "/projects/fin-ai" },
  { id: "lora-reproduction", label: "LoRA Reproduction", href: "/projects/lora-reproduction" },
  { id: "movie-recommendation-system", label: "Movie Recommendation System", href: "/projects/movie-recommendation-system" },
] as const;

export type WorkAreaId = (typeof workAreas)[number]["id"];
export type Technology = { name: string; usedIn: WorkAreaId[] };
export type TechnologyGroup = { title: string; items: Technology[] };

export const technologyGroups: TechnologyGroup[] = [
  {
    title: "Generative AI / LLMs",
    items: [
      { name: "LLM workflows", usedIn: ["spec-tag", "fin-ai"] },
      { name: "RAG", usedIn: ["spec-tag"] },
      { name: "LangGraph", usedIn: ["spec-tag"] },
      { name: "Tool calling", usedIn: ["fin-ai"] },
      { name: "Structured outputs", usedIn: ["spec-tag"] },
      { name: "LoRA / parameter-efficient fine-tuning", usedIn: ["lora-reproduction"] },
    ],
  },
  {
    title: "ML / NLP",
    items: [
      { name: "PyTorch", usedIn: ["spec-tag", "lora-reproduction", "movie-recommendation-system"] },
      { name: "TensorFlow / Keras", usedIn: ["ev-coolant"] },
      { name: "Hugging Face Transformers / PEFT", usedIn: ["lora-reproduction"] },
      { name: "scikit-learn", usedIn: [] },
      { name: "LightGBM", usedIn: ["movie-recommendation-system"] },
      { name: "sentence-transformers", usedIn: ["spec-tag"] },
      { name: "DBSCAN / LOESS", usedIn: ["fuel-analytics"] },
    ],
  },
  {
    title: "Retrieval",
    items: [
      { name: "Embeddings", usedIn: ["spec-tag", "movie-recommendation-system"] },
      { name: "Semantic search", usedIn: ["spec-tag"] },
      { name: "pgvector", usedIn: ["spec-tag"] },
      { name: "Maximal Marginal Relevance (MMR) reranking", usedIn: ["spec-tag"] },
    ],
  },
  {
    title: "Backend / data",
    items: [
      { name: "Python", usedIn: ["spec-tag", "fuel-analytics", "ev-coolant", "fin-ai", "lora-reproduction", "movie-recommendation-system"] },
      { name: "SQL", usedIn: [] },
      { name: "FastAPI", usedIn: ["spec-tag", "fin-ai", "movie-recommendation-system"] },
      { name: "REST APIs", usedIn: [] },
      { name: "PostgreSQL", usedIn: ["spec-tag"] },
      { name: "RabbitMQ", usedIn: ["spec-tag"] },
      { name: "OBD / CAN telemetry", usedIn: ["fuel-analytics", "ev-coolant"] },
    ],
  },
  {
    title: "MLOps / cloud",
    items: [
      { name: "Docker", usedIn: ["movie-recommendation-system"] },
      { name: "AWS", usedIn: ["spec-tag", "movie-recommendation-system"] },
      { name: "MLflow", usedIn: [] },
      { name: "OpenTelemetry", usedIn: [] },
      { name: "GitHub Actions (CI/CD)", usedIn: [] },
      { name: "Git", usedIn: [] },
    ],
  },
];
