import type { ProjectArticleCaseStudy } from "@/content/project-article";

export const movieRecommendationCaseStudy: ProjectArticleCaseStudy = {
  meta: {
    title: "Movie Recommendation System",
    summary: "A movie discovery application combining four retrieval signals with a LightGBM reranker, evaluated with held-out ratings and a bounded warm-request benchmark.",
    category: "Independent project · recommendation systems",
    role: "Independent end-to-end implementation",
    status: "Deployed application",
    stack: ["Python", "Next.js", "FastAPI", "FAISS", "LightGBM", "AWS Lambda", "TMDB"],
  },
  toc: [
    { id: "summary", label: "Summary" }, { id: "problem", label: "Problem" },
    { id: "contribution", label: "Implementation" }, { id: "system-overview", label: "Architecture" },
    { id: "workflow", label: "Request flow" }, { id: "evaluation", label: "Evaluation" },
    { id: "decisions", label: "Design decisions" }, { id: "limitations", label: "Limitations" },
  ],
  resources: [
    { label: "Open live demo", href: "https://movie-recommendation-system-phi-eight.vercel.app/", description: "Deployed movie discovery experience" },
    { label: "View source on GitHub", href: "https://github.com/rahul2-byte/movie-recommendation-system", description: "Application, evaluation code, and project documentation" },
    { label: "MovieLens 32M dataset", href: "https://grouplens.org/datasets/movielens/32m/", description: "Dataset source documentation" },
  ],
  facts: [
    { value: "4", label: "retrieval sources" },
    { value: "0.282", label: "NDCG@10 · reranker" },
    { value: "32 ms", label: "warm HTTP P50 · benchmark" },
  ],
  sections: [
    {
      id: "summary", eyebrow: "Project summary", title: "Retrieve broadly, then rank candidates with learned features",
      paragraphs: [
        "The application accepts up to five seed movies, combines candidate lists from ALS, item-graph, two-tower, and content retrieval, then reranks candidates with LightGBM LambdaRank. TMDB metadata supports the product-facing movie records.",
        "The project includes a Next.js interface, FastAPI service, offline model artifacts, and a serverless backend deployment. Offline ranking metrics and a warm-request benchmark are documented; they do not establish online user impact.",
      ],
      callout: { title: "Evidence boundary", body: "The available metrics measure held-out-rating ranking and warm requests in a bounded benchmark. No online A/B test, engagement lift, cold-start latency, or production throughput result is claimed." },
    },
    {
      id: "problem", eyebrow: "Problem", title: "Turn a few known films into useful discovery candidates",
      paragraphs: ["A single similarity signal can miss relevant films with different metadata or interaction patterns. The system uses several retrieval approaches to broaden candidate generation and a learned ranker to order the merged results."],
      bullets: ["Build candidates from complementary interaction and content representations.", "Use a common ranking stage after candidate merging.", "Present the result through a working web interface and API."],
    },
    {
      id: "contribution", eyebrow: "Implementation", title: "Offline retrieval and ranking feed an API-backed application",
      paragraphs: ["The implementation prepares MovieLens interaction data, builds four retrieval sources and ranking features, and serves recommendations through FastAPI. The Next.js frontend supports movie search, seed selection, and result browsing; TMDB supplies movie metadata."],
      bullets: ["Candidate sources: ALS, item graph, two-tower, and content retrieval.", "Reciprocal-rank fusion merges candidate lists before LightGBM LambdaRank reranking.", "The backend is packaged for AWS Lambda; the frontend is deployed separately."],
    },
    {
      id: "evaluation", eyebrow: "Evaluation", title: "Offline ranking improved over popularity on the documented split",
      paragraphs: ["The repository reports held-out ranking evaluation on later positive ratings (rating ≥ 3.0). The warm-request benchmark uses 50 requests across five seeds. These are offline and bounded measurements, not evidence of online engagement or cold-start behavior."],
    },
    {
      id: "limitations", eyebrow: "Limitations", title: "The evaluation does not measure user outcomes or cold starts",
      paragraphs: ["The offline target is derived from historical ratings, which may not match a user’s future choices. The latency sample covers warm requests in the documented setup and excludes cold starts and API Gateway overhead. No online A/B evaluation or engagement metric is available."],
      bullets: ["NDCG@10 is a ranking metric on the repository’s held-out split, not a measure of satisfaction.", "The warm benchmark is small and does not establish throughput or tail latency at scale.", "No online experiment establishes that recommendations change clicks, watch time, or retention."],
    },
  ],
  systemOverview: {
    id: "system-overview", eyebrow: "Architecture", title: "Four candidate sources share one reranking stage", evidence: "Repository implementation and evaluation documentation",
    paragraphs: ["MovieLens-derived model artifacts power ALS, item-graph, two-tower, and content retrieval. Reciprocal-rank fusion combines candidates; ranking features feed LightGBM LambdaRank. The FastAPI backend serves recommendations and metadata-backed results to the Next.js client."],
  },
  workflow: {
    id: "workflow", eyebrow: "Request flow", title: "Seed films become merged and reranked candidates",
    paragraphs: ["The client sends selected MovieLens IDs to the recommendation API. The service gathers candidates from the retrieval sources, fuses their rankings, constructs features, applies the ranker, and returns enriched results."],
  },
  flows: [{ title: "Recommendation pipeline", caption: "Offline-trained artifacts support online candidate retrieval and ranking.", lanes: [{ label: "Request", steps: [{ title: "Select seed films", detail: "Up to five MovieLens IDs" }, { title: "Retrieve candidates", detail: "ALS, item graph, two-tower, content" }, { title: "Fuse rankings", detail: "Reciprocal-rank fusion" }, { title: "Rerank", detail: "LightGBM LambdaRank" }] }] }],
  tables: {
    api: { title: "Pipeline components", caption: "Implemented system boundaries described in the project repository.", columns: ["Stage", "Implementation"], rows: [
      { Stage: "Candidate generation", Implementation: "ALS, item graph, two-tower, and content retrieval" },
      { Stage: "Candidate merge", Implementation: "Reciprocal-rank fusion" },
      { Stage: "Ranking", Implementation: "LightGBM LambdaRank" },
      { Stage: "Application", Implementation: "Next.js frontend and FastAPI backend" },
      { Stage: "Movie metadata", Implementation: "TMDB enrichment" },
    ] },
    evaluation: { title: "Offline ranking and warm-request results", caption: "Ranking metrics use the documented held-out positive-rating split. Latency uses 50 warm requests and five seeds; excludes cold starts and API Gateway overhead.", columns: ["Measure", "Popularity", "RRF", "LightGBM", "Scope"], rows: [
      { Measure: "NDCG@10", Popularity: "0.179199", RRF: "0.276502", LightGBM: "0.281976", Scope: "Held-out ratings ≥ 3.0" },
      { Measure: "HTTP latency P50", Popularity: "—", RRF: "—", LightGBM: "32.02 ms", Scope: "Cached metadata, 50 requests, 5 seeds" },
      { Measure: "HTTP latency P95", Popularity: "—", RRF: "—", LightGBM: "35.35 ms", Scope: "Same warm benchmark" },
      { Measure: "HTTP latency P99", Popularity: "—", RRF: "—", LightGBM: "37.38 ms", Scope: "Same warm benchmark" },
    ] },
    decisions: { title: "Design choices and limits", caption: "The architecture separates recall from ranking; measurements remain bounded by their evaluation setup.", columns: ["Choice", "Purpose", "Limit"], rows: [
      { Choice: "Four retrieval sources", Purpose: "Combine different recommendation signals", Limit: "More artifacts and alignment checks" },
      { Choice: "Reciprocal-rank fusion", Purpose: "Merge source rankings", Limit: "Fusion does not itself establish relevance" },
      { Choice: "LightGBM LambdaRank", Purpose: "Rerank candidates using features", Limit: "Quality depends on offline labels and split" },
      { Choice: "Warm-request benchmark", Purpose: "Measure a repeatable serving path", Limit: "Does not cover cold starts or load" },
    ] },
    skills: { title: "Implemented capabilities", caption: "Capabilities grounded in code and project documentation.", columns: ["Capability", "Evidence"], rows: [
      { Capability: "Recommendation systems", Evidence: "Four retrieval sources, rank fusion, and learned reranking" },
      { Capability: "Evaluation", Evidence: "Held-out ranking metrics and bounded warm-request benchmark" },
      { Capability: "Application engineering", Evidence: "Next.js client and FastAPI service" },
      { Capability: "Deployment", Evidence: "AWS Lambda backend and separately deployed frontend" },
    ] },
  },
};
