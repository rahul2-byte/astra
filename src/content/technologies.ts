/** Work a skill can be traced to. Every link restates something in experience.ts, projects.ts or the resume. */
export const workAreas = [
  { id: "spec-tag", label: "Spec Tag recommender", short: "Spec Tag", href: "/#spec-tag" },
  { id: "fuel-analytics", label: "Fuel Analytics", short: "Fuel Analytics", href: "/#fuel-analytics" },
  { id: "ev-coolant", label: "EV coolant temperature", short: "EV coolant", href: "/#ev-coolant" },
  { id: "undercurrent", label: "Undercurrent", short: "Undercurrent", href: "/projects/undercurrent" },
  { id: "tripline", label: "Tripline", short: "Tripline", href: "/projects/tripline" },
  { id: "fin-ai", label: "FIN-AI", short: "FIN-AI", href: "/projects/fin-ai" },
  { id: "lora-reproduction", label: "LoRA Reproduction", short: "LoRA", href: "/projects/lora-reproduction" },
  { id: "movie-recommendation-system", label: "Movie Recommendation System", short: "Movie Recommendation", href: "/projects/movie-recommendation-system" },
  { id: "document-qa-chatbot", label: "Document Q&A Chatbot", short: "Document Q&A", href: "/projects/document-qa-chatbot" },
] as const;

export type WorkAreaId = (typeof workAreas)[number]["id"];
export type Technology = {
  name: string;
  /** Label under the icon, when the full name is too long for it. */
  short?: string;
  usedIn: WorkAreaId[];
  /** What I did with it, from experience.ts, projects.ts, the resume or the project's repository. */
  how: string;
};
export type TechnologyGroup = { title: string; items: Technology[] };

/** The tools I would expect to be asked about. The resume carries the full list. */
export const technologyGroups: TechnologyGroup[] = [
  {
    title: "LLMs",
    items: [
      { name: "RAG", usedIn: ["spec-tag", "document-qa-chatbot"], how: "Past vehicle tags guide new suggestions at Intangles, and a chatbot answers from documents with checked page numbers." },
      { name: "LangGraph", usedIn: ["spec-tag"], how: "Runs the vehicle-tag recommendation workflow in production." },
      { name: "Tool calling", usedIn: ["fin-ai"], how: "FIN-AI’s model chooses from nine schema-defined tools, within set limits." },
      { name: "LoRA / parameter-efficient fine-tuning", short: "LoRA fine-tuning", usedIn: ["lora-reproduction"], how: "Wrote the adapter layer myself and matched it against Hugging Face PEFT." },
    ],
  },
  {
    title: "Machine learning",
    items: [
      { name: "PyTorch", usedIn: ["spec-tag", "lora-reproduction", "movie-recommendation-system"], how: "A projection network for tag retrieval, custom LoRA layers and a two-tower film retriever." },
      { name: "TensorFlow / Keras", short: "TensorFlow", usedIn: ["ev-coolant"], how: "Features, limits and fallbacks around an LSTM for EV battery coolant temperature." },
      { name: "Hugging Face Transformers / PEFT", short: "Hugging Face", usedIn: ["lora-reproduction"], how: "RoBERTa fine-tuning across 27 runs, with PEFT as the reference." },
      { name: "scikit-learn", usedIn: ["undercurrent", "lora-reproduction", "movie-recommendation-system"], how: "The prediction model in Undercurrent, and part of the stack for the LoRA study and movie recommender." },
    ],
  },
  {
    title: "Backend and data",
    items: [
      { name: "Python", usedIn: ["spec-tag", "fuel-analytics", "ev-coolant", "undercurrent", "tripline", "fin-ai", "lora-reproduction", "movie-recommendation-system", "document-qa-chatbot"], how: "My main language, used in all of the work here." },
      { name: "SQL", usedIn: ["undercurrent"], how: "Queries over 147.7 million trades in Undercurrent’s DuckDB warehouse." },
      { name: "FastAPI", usedIn: ["spec-tag", "undercurrent", "fin-ai", "movie-recommendation-system", "document-qa-chatbot"], how: "Serves the vehicle-tag and movie recommenders, the document chatbot and Undercurrent." },
      { name: "pgvector", usedIn: ["spec-tag"], how: "Stores and searches the tag embeddings inside PostgreSQL." },
    ],
  },
  {
    title: "Cloud and tools",
    items: [
      { name: "Docker", usedIn: ["tripline", "movie-recommendation-system"], how: "Packages the movie recommender for AWS Lambda, and seals off untrusted servers in Tripline." },
      { name: "AWS", usedIn: ["spec-tag", "movie-recommendation-system"], how: "Bedrock inference at Intangles and Lambda for the movie recommender." },
      { name: "RabbitMQ", usedIn: ["spec-tag"], how: "Built the consumers for tag recommendations and embeddings." },
      { name: "GitHub Actions (CI/CD)", short: "GitHub Actions", usedIn: ["undercurrent", "fin-ai", "movie-recommendation-system"], how: "Checks and tests for FIN-AI and Undercurrent, and deployment for the movie recommender." },
    ],
  },
];
