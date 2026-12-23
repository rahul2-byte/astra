import type { CaseStudy } from "./types";

export const movies: CaseStudy = {
  commit: "ea637af97421406876f3b9dcde2d9422df91d82f",
  stats: [
    { value: "+57%", label: "ranking score (NDCG@10) over a popularity list", accent: true },
    { value: "31.9M", label: "ratings in the dataset" },
    { value: "4", label: "models, merged into one list" },
    { value: "26.7 ms", label: "median model time, on one machine" },
  ],
  accentColumn: 3,
  background: [
    "A new visitor has no history, so the only clue is the films they pick right now, five at most.",
    "The catalog has 86,007 films. Scoring all of them carefully for every request is slow, so the work is split: four quick models find a few hundred candidates, and a slower one puts them in order.",
  ],
  steps: [
    { title: "Clean the data and split it by time", icon: "scissors", text: "31.9 million MovieLens ratings are matched to TMDB details. For each person, the oldest ratings train the models and later ones test them, so a model never sees that person’s future.", source: "docs/wiki/03-data-and-features.md" },
    { title: "Find candidates four ways", icon: "search", text: "ALS finds films with the same audience pattern. An item graph finds films liked together. A two-tower network learns it from pairs. A content model compares the metadata. Each offers up to 200 films per pick.", source: "docs/wiki/04-training-and-models.md" },
    { title: "Merge the lists by position", icon: "funnel", text: "The four models score on different scales, so the raw numbers can’t be compared. Each film earns 1 / (60 + its position) from every list it is on, and the best 300 go through.", source: "docs/wiki/05-retrieval-and-ranking.md" },
    { title: "Rank the shortlist", icon: "podium", text: "LightGBM orders the 300 using 11 signals, such as how many models agreed, where each one placed the film and how popular it is.", source: "docs/wiki/05-retrieval-and-ranking.md" },
    { title: "Pack it all into one file set", icon: "box", text: "Models, search indexes and feature data ship as one bundle with a hash for every part. The loader rejects a damaged or mixed bundle.", source: "docs/wiki/07-compression-and-artifacts.md" },
  ],
  excerpt: {
    title: "Adding up four opinions",
    note: "The fusion step used in both training and serving. A film that several models place near the top beats one that a single model loves.",
    source: "backend/retrieval/rank_fusion.py#L6-L10",
    code: `def reciprocal_rank_score(ranks: Iterable[int], rank_constant: int) -> float:
    """Return reciprocal-rank fusion evidence for positive source ranks."""
    if rank_constant < 1:
        raise ValueError("rank_constant must be positive")
    return sum(1.0 / (rank_constant + rank) for rank in ranks if rank > 0)`,
  },
  shots: [],
  tables: [
    {
      title: "How good is each model alone?",
      caption: "Share of the films people went on to rate well that appear in the first 10 and first 100 results. 198,935 validation queries.",
      headings: ["Model", "Recall@10", "Recall@100", "Median time"],
      rows: [
        ["ALS", "0.0634", "0.3518", "0.33 ms"],
        ["Item graph", "0.0580", "0.2733", "0.33 ms"],
        ["Two-tower", "0.0523", "0.2977", "0.32 ms"],
        ["Content", "0.0045", "0.0196", "0.33 ms"],
        ["Popularity (baseline)", "0.0375", "0.2130", "not listed"],
      ],
      note: "ALS is the strongest on its own.",
      source: "docs/wiki/05-retrieval-and-ranking.md",
    },
    {
      title: "How small can the bundle get?",
      caption: "Size after compressing the indexes, and how much of the top 300 stays the same as a reference bundle (1.0 is identical).",
      headings: ["Format", "Size", "Same top 100", "Same top 300"],
      rows: [
        ["Uncompressed", "208.5 MB", "1.0000", "0.9802"],
        ["FP16", "151.5 MB", "1.0000", "0.9802"],
        ["INT8 (chosen)", "123.0 MB", "1.0000", "1.0000"],
        ["SQ6", "115.9 MB", "1.0000", "0.9481"],
        ["SQ4", "108.8 MB", "0.9608", "0.8127"],
      ],
      note: "INT8 cuts 41% of the size and keeps the same top 300 as the reference bundle.",
      source: "docs/wiki/06-evaluation-and-experiments.md",
    },
  ],
  receipts: [
    { claim: "NDCG@10 of 0.281976 with LightGBM", quote: "LightGBM 0.281976 0.195100 0.213656", source: "docs/wiki/06-evaluation-and-experiments.md" },
    { claim: "57% better than popularity", quote: "NDCG@10 +0.102777 +57.38%", source: "docs/wiki/06-evaluation-and-experiments.md" },
    { claim: "31.9 million ratings", quote: "Ratings retained 31,890,244", source: "docs/wiki/03-data-and-features.md" },
    { claim: "86,007 films", quote: "Enriched catalog rows 86,007", source: "docs/wiki/03-data-and-features.md" },
    { claim: "No peeking at a person’s future", quote: "This prevents a user’s future interaction from entering that same user’s training history.", source: "docs/wiki/03-data-and-features.md" },
    { claim: "26.70 ms median in-process", quote: "In-process model path 26.70 ms 31.88 ms 34.65 ms", source: "docs/wiki/09-deployment-reliability.md" },
    { claim: "INT8 is 41% smaller", quote: "(208,456,514 - 123,048,393) / 208,456,514 = 40.97%", source: "docs/wiki/07-compression-and-artifacts.md" },
  ],
};
