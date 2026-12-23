import type { MapIcon } from "@/components/pixel/map-icons";

export type FlowNode = { label: string; icon: MapIcon; detail: string };

/**
 * The work at Intangles. Every point and pipeline step restates the resume in plainer words.
 */
export const experience = {
  dates: "Apr 2022 – Present",
  /** The at-a-glance strip. Each value restates a figure from the workstreams below. */
  highlights: [
    { value: "4+", label: "years as a machine learning engineer" },
    { value: "150,000", label: "vehicles covered by the fuel analytics I work on" },
    { value: "97%", label: "of tag requests ended with a suggestion the user kept" },
    { value: "< 1 s", label: "for 95% of tag requests, LLM call included" },
  ],
  workstreams: [
    {
      id: "spec-tag",
      title: "Spec Tag recommender",
      metric: { value: "97%", label: "of about 10,500 first requests, over three months: users kept at least one suggested tag" },
      tags: ["LangGraph", "FastAPI", "PyTorch", "pgvector", "AWS Bedrock", "RabbitMQ"],
      flow: [
        { label: "Request", icon: "tag", detail: "A request for tags comes in through FastAPI or a RabbitMQ queue." },
        { label: "Workflow", icon: "graph", detail: "LangGraph runs the steps that follow." },
        { label: "Embedding", icon: "scatter", detail: "Sentence-transformer embeddings and a small PyTorch projection network turn the request into a vector." },
        { label: "Search", icon: "search", detail: "pgvector finds the closest tags that people assigned by hand in the past." },
        { label: "Rerank", icon: "podium", detail: "Results are sorted into confidence tiers, and MMR reranking keeps them varied." },
        { label: "LLM", icon: "chip", detail: "A model on AWS Bedrock suggests tags for the vehicle." },
        { label: "Checks", icon: "shield", detail: "Code parses the JSON, fixes the types and applies fixed rules to every suggestion." },
        { label: "Team review", icon: "person", detail: "The team reviews the 4–5 suggested tags." },
      ] as FlowNode[],
      points: [
        { label: "What it is", text: "An internal tool that suggests 4–5 tags for a vehicle. It looks up tags people assigned by hand in the past, and an LLM on AWS Bedrock makes the suggestions." },
        { label: "What I built", text: "The LangGraph workflow, the FastAPI service, the search behind it, the RabbitMQ consumers, and the code that checks every suggestion before the team sees it." },
        { label: "How it did", text: "In real use over three months, users kept at least one suggestion in 97% of about 10,500 first requests. 95% of requests finished in under a second, LLM call included." },
      ],
    },
    {
      id: "fuel-analytics",
      title: "Fuel Analytics",
      metric: { value: "15%", label: "fewer theft alerts a month" },
      comparison: [
        { label: "before", value: 7500, display: "7,500" },
        { label: "after", value: 6375, display: "6,375" },
      ],
      tags: ["Python", "DBSCAN", "LOESS", "Vehicle sensor data"],
      flow: [
        { label: "Sensor data", icon: "pump", detail: "Fuel levels come in from 150,000 vehicles, with about 530,000 refills a month." },
        { label: "Detection", icon: "search", detail: "DBSCAN and LOESS find refills and thefts, including small ones the old thresholds missed." },
        { label: "Alerts and estimates", icon: "bell", detail: "Customers see theft alerts and how much fuel went in." },
      ] as FlowNode[],
      points: [
        { label: "What it is", text: "Customers use it to see refills and possible fuel theft across 150,000 vehicles." },
        { label: "What I built", text: "Detection for the small refills and thefts that the old thresholds missed, smoothing that removes noise from the fuel signal, and an estimate of how much fuel went in." },
        { label: "How it did", text: "Theft alerts fell from 7,500 to 6,375 a month across matching three-month periods, and I went through feedback from customers and account managers. For events with complete logs and good readings, the refill estimate is within ±5% of what customers recorded." },
      ],
    },
    {
      id: "ev-coolant",
      title: "EV battery coolant temperature",
      metric: { value: "LSTM", label: "with physical limits and a fallback around it" },
      tags: ["TensorFlow / Keras", "LSTM", "Vehicle sensor data"],
      flow: [
        { label: "Sensor data", icon: "battery", detail: "Uneven vehicle readings are cleaned up and joined with the outside temperature." },
        { label: "LSTM", icon: "chip", detail: "An existing TensorFlow/Keras model works on the prepared data." },
        { label: "Safety checks", icon: "shield", detail: "Results outside what is physically possible are clipped. Missing inputs or a poor result trigger a fixed fallback." },
        { label: "Health states", icon: "dial", detail: "Each battery gets a contextual state and a forecast state." },
      ] as FlowNode[],
      points: [
        { label: "What it is", text: "A TensorFlow/Keras LSTM that rates the health of an electric vehicle’s battery cooling. The model already existed, and I worked on it as part of a team." },
        { label: "What I did", text: "Prepared the uneven sensor data and built the outside-temperature features. I also added limits based on what is physically possible, and fixed fallbacks for when readings are missing or the model is unreliable." },
      ],
    },
  ],
};
