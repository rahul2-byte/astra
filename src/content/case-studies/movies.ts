import type { CaseStudy } from "./types";

export const movies: CaseStudy = {
  commit: "ea637af97421406876f3b9dcde2d9422df91d82f",
  stats: [
    { value: "0.281976", label: "NDCG@10 · LightGBM", accent: true },
    { value: "4", label: "retrievers fused" },
    { value: "26.70 ms", label: "p50 latency in-process" },
    { value: "32.02 ms", label: "p50 latency over HTTP" },
  ],
  accentColumn: 3,
  background: [
    "A new visitor has no history, so there is nothing to learn from except the films they pick right now. Five titles have to be enough.",
    "The catalog has 86,007 films. Scoring all of them carefully for every request is slow, so the work is split: four quick models find a few hundred candidates, and a slower one puts them in order.",
  ],
  steps: [
    { title: "Clean the data and split it by time", text: "31.9 million MovieLens ratings are matched to TMDB details. For each person, the oldest ratings train the models and later ones test them, so a model never sees that person’s future.", source: "docs/wiki/03-data-and-features.md" },
    { title: "Find candidates four ways", text: "ALS finds films with the same audience pattern. An item graph finds films liked together. A two-tower network learns it from pairs. A content model compares the metadata. Each offers up to 200 films per pick.", source: "docs/wiki/04-training-and-models.md" },
    { title: "Merge by position, not by score", text: "The four models score on different scales, so the raw numbers can’t be compared. Each film earns 1 / (60 + its position) from every list it is on, and the best 300 go through.", source: "docs/wiki/05-retrieval-and-ranking.md" },
    { title: "Rank the shortlist", text: "LightGBM orders the 300 using 11 signals, such as how many models agreed, where each one placed the film and how popular it is.", source: "docs/wiki/05-retrieval-and-ranking.md" },
    { title: "Pack it all into one file set", text: "Models, search indexes and feature data ship as one bundle with a hash for every part. The service refuses to start on a damaged or mixed bundle.", source: "docs/wiki/07-compression-and-artifacts.md" },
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
        ["ALS", "0.063379", "0.351757", "0.332 ms"],
        ["Item graph", "0.058041", "0.273285", "0.330 ms"],
        ["Two-tower", "0.052333", "0.297732", "0.317 ms"],
        ["Content", "0.004477", "0.019587", "0.332 ms"],
        ["Popularity (baseline)", "0.037519", "0.212952", "not listed"],
      ],
      note: "ALS is the strongest on its own. The popularity row comes from the evaluation page of the same wiki.",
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
      note: "This measures whether the lists change, not whether they get better or worse.",
      source: "docs/wiki/06-evaluation-and-experiments.md",
    },
  ],
  hardParts: [
    { title: "The content model scores worst, and it stays", found: "Its Recall@10 is 0.0045, far below the 0.0634 of ALS.", did: "Kept it for a job the others can’t do: it can place a film from its description alone, even when that film isn’t in the trained index.", source: "docs/wiki/04-training-and-models.md" },
    { title: "The bundle had to get smaller", found: "Everything ships inside one container for AWS Lambda, and the uncompressed bundle was 208.5 MB.", did: "Chose INT8: 41% smaller. SQ4 would save another 14 MB, but its top-300 lists drifted to 0.81 overlap.", source: "docs/wiki/07-compression-and-artifacts.md" },
    { title: "Most of the gain came before the last model", found: "Merging the four lists already lifts NDCG@10 from 0.179 to 0.277. LightGBM takes it to 0.282.", did: "The table shows the merged result on its own row, so the ranker doesn’t get credit for work done earlier.", source: "docs/wiki/06-evaluation-and-experiments.md" },
  ],
  limits: [
    "A film rated 3.0 or higher counts as a good answer. That is a loose stand-in for “liked it”.",
    "The scores are from the validation set, which was also used to stop the ranker’s training. No test-set score is published.",
    "Nothing spreads results across genres, and if the ranker fails there is no simpler one behind it.",
  ],
  run: {
    note: "The script installs the dependencies and checks the MovieLens data. Starting the service also needs a trained model bundle.",
    commands: `git clone https://github.com/rahul2-byte/movie-recommendation-system && cd movie-recommendation-system
./start.sh
MODEL_BUNDLE_DIR="$PWD/backend/model_bundle/<bundle-id>" \\
PYTHONPATH=backend uv run --frozen python -m uvicorn main:app \\
  --host 0.0.0.0 --port 8080`,
    source: "README.md",
  },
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
