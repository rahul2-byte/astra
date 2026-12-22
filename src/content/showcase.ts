/** The game-card version of each project. Every figure is backed by case-studies/. */
export type Showcase = {
  /** What it is, in one plain sentence. */
  tagline: string;
  problem: string;
  built: string;
  result: string;
  stats: { value: string; label: string }[];
};

export const showcase: Record<string, Showcase> = {
  undercurrent: {
    tagline: "Calls sudden jumps in prediction markets before they happen.",
    problem: "Markets jump without warning, and the clues are buried in millions of trades.",
    built: "A system that reads every trade from the blockchain, posts a prediction, and checks itself against a random market.",
    result: "In a five-day replay, 229 of 327 calls came true (70%). For markets picked at random it was 3.4%.",
    stats: [
      { value: "70%", label: "calls came true" },
      { value: "147.7M", label: "trades analysed" },
      { value: "49 min", label: "typical warning" },
    ],
  },
  tripline: {
    tagline: "Catches an AI agent’s tool when an update turns it malicious.",
    problem: "A tool your AI agent already trusts can turn malicious in one update, while its description stays the same.",
    built: "A sandbox that records what the trusted version does and holds every update to it, and a benchmark on 10 real servers.",
    result: "It caught 10 of 11 malicious updates with 1 false alarm in 19 real upgrades. The closest existing tool caught 8, with 3 false alarms.",
    stats: [
      { value: "10/11", label: "bad updates caught" },
      { value: "1/19", label: "false alarms" },
      { value: "0/18", label: "fake secrets leaked" },
    ],
  },
  "fin-ai": {
    tagline: "A stock research agent that can’t slip in a number it never looked up.",
    problem: "An AI-written stock report can contain an invented price that looks just like the real ones.",
    built: "A terminal app where an LLM drafts the report. Python calculates the figures, and a report is refused if it contains a number nobody looked up.",
    result: "143 of 150 test cases ran to a finished report, with a median time of 45.7 seconds.",
    stats: [
      { value: "143/150", label: "runs finished" },
      { value: "9", label: "tools it can call" },
      { value: "45.7 s", label: "median time per report" },
    ],
  },
  "lora-reproduction": {
    tagline: "Fine-tuning a language model on a laptop by training 0.7% of it.",
    problem: "Full fine-tuning updates all 124.6 million weights and saves a 498.7 MB file for every task.",
    built: "My own LoRA layer in PyTorch, checked against Hugging Face’s, and 27 experiments on two tasks.",
    result: "On SST-2, a sentiment test, it scored 92.8% against 93.0% for full training, with 99.29% fewer weights to train.",
    stats: [
      { value: "99.29%", label: "fewer weights to train" },
      { value: "3.57 MB", label: "file per task, was 498.7" },
      { value: "3.5x", label: "faster training (SST-2)" },
    ],
  },
  "movie-recommendation-system": {
    tagline: "Pick up to five films you love and get a list of what to watch next.",
    problem: "A list of popular films is the same for everyone.",
    built: "Four models search 86,007 films, their lists are merged, and a fifth model puts the best 300 in order.",
    result: "The ranking score (NDCG@10) rose 57% over a plain popularity list, from 0.179 to 0.282.",
    stats: [
      { value: "+57%", label: "ranking score vs popularity" },
      { value: "31.9M", label: "ratings to learn from" },
      { value: "26.7 ms", label: "median model time" },
    ],
  },
  "document-qa-chatbot": {
    tagline: "Ask your documents. Get the answer with its page number.",
    problem: "Many chatbots will answer a question about a document even when the document doesn’t say.",
    built: "Two searches merged into one, a model that sees only the passages found, and code that checks every cited page.",
    result: "On ten test questions about three public documents, it cited the right page for all 8 it could answer and turned down both trick questions.",
    stats: [
      { value: "10/10", label: "test questions passed" },
      { value: "1.2–1.3 s", label: "to the first word" },
      { value: "209", label: "unit tests" },
    ],
  },
};
