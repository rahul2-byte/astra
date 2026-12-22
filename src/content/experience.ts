export type FlowNode = { label: string; detail: string };

/**
 * Pipeline diagrams for the workstreams. Every label and detail restates wording from the points
 * below (or the resume). Where the source does not state an order or an edge, the diagram stays
 * simple instead of guessing.
 */
export const experience = {
  dates: "Apr 2022 – Present",
  outcomes: [
    { value: "150,000", label: "vehicles covered by Fuel Analytics" },
    { value: "530,000", label: "refill events each month" },
  ],
  /** The at-a-glance strip. Each value restates a figure from the workstreams below. */
  highlights: [
    { value: "4+", label: "years of experience" },
    { value: "150,000", label: "vehicles covered by Fuel Analytics" },
    { value: "97%", label: "of about 10,500 first requests kept at least one suggestion" },
    { value: "p95 < 1 s", label: "Spec Tag latency, including Bedrock" },
  ],
  workstreams: [
    {
      id: "spec-tag",
      title: "Spec Tag recommender",
      metric: { value: "97%", label: "of about 10,500 first requests kept at least one suggestion" },
      tags: ["LangGraph", "FastAPI", "sentence-transformers", "PyTorch", "pgvector", "MMR", "RabbitMQ"],
      flow: [
        { label: "Requests", detail: "RabbitMQ consumers and FastAPI" },
        { label: "LangGraph", detail: "workflow" },
        { label: "Embeddings", detail: "sentence-transformer embeddings and a PyTorch projection network" },
        { label: "pgvector", detail: "retrieval" },
        { label: "Rerank", detail: "confidence tiers and MMR reranking" },
        { label: "Inference", detail: "Bedrock inference" },
        { label: "Checks", detail: "JSON, type, and deterministic checks" },
        { label: "Team review", detail: "4–5 vehicle tags reviewed by the team" },
      ] as FlowNode[],
      points: [
        "Built an internal RAG recommender for 4–5 vehicle tags per request with LangGraph, FastAPI, sentence-transformer embeddings, a PyTorch projection network, pgvector, confidence tiers, and MMR reranking.",
        "At least one suggestion was kept on 97% of about 10,500 first requests over three months; p95 latency stayed under one second including Bedrock. Added RabbitMQ consumers and JSON, type, and deterministic checks before team review.",
      ],
    },
    {
      id: "fuel-analytics",
      title: "Fuel Analytics",
      metric: { value: "15%", label: "fewer monthly theft alerts" },
      comparison: [
        { label: "before", value: 7500, display: "7,500" },
        { label: "after", value: 6375, display: "6,375" },
      ],
      tags: ["DBSCAN", "LOESS", "OBD data"],
      flow: [
        { label: "OBD data", detail: "150,000 vehicles and about 530,000 monthly refill events" },
        { label: "DBSCAN / LOESS", detail: "extended to detect small events missed by thresholds or sensor limits" },
        { label: "Alerts and estimates", detail: "moving-average smoothing took theft alerts from 7,500 to 6,375; refill estimates within ±5%" },
      ] as FlowNode[],
      points: [
        "Extended DBSCAN/LOESS on OBD data for customer-facing analytics across 150,000 vehicles and about 530,000 monthly refill events; added detection for small events missed by existing thresholds or sensor limits.",
        "Moving-average smoothing cut monthly theft alerts from 7,500 to 6,375 (15%), checked across matched three-month periods with customer and account-manager feedback. Refill estimates were within ±5% per eligible event; missing logs, bad readings, outliers, and failed estimates were excluded.",
      ],
    },
    {
      id: "ev-coolant",
      title: "EV battery coolant temperature",
      metric: { value: "contextual + forecast", label: "health states, with physical-bound checks and fallbacks" },
      tags: ["TensorFlow / Keras", "LSTM", "OBD/CAN"],
      flow: [
        { label: "OBD/CAN data", detail: "irregular telemetry and ambient-temperature features" },
        { label: "LSTM", detail: "existing TensorFlow/Keras pipeline" },
        { label: "Safety checks", detail: "physical-bound checks, output clipping, and deterministic fallbacks for missing inputs or degraded inference" },
        { label: "Health states", detail: "contextual and forecast" },
      ] as FlowNode[],
      points: [
        "Prepared irregular OBD/CAN data and ambient-temperature features for an existing TensorFlow/Keras LSTM pipeline, producing contextual and forecast health states.",
        "Added physical-bound checks and output clipping, with deterministic fallbacks for missing inputs or degraded inference.",
      ],
    },
  ],
};
