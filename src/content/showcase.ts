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
    result: "In a five-day replay, 229 of 327 calls came true. Random markets managed 3.4%.",
    stats: [
      { value: "70%", label: "calls came true" },
      { value: "147.7M", label: "trades analysed" },
      { value: "49 min", label: "typical warning" },
    ],
  },
  tripline: {
    tagline: "A tripwire for AI agents: it catches a tool update that turns bad.",
    problem: "A trusted agent tool can turn malicious in one update, and its description still looks the same.",
    built: "A sandbox that records what the trusted version does and holds every update to it. Plus a benchmark of 10 real servers.",
    result: "It caught 10 of 11 malicious updates with 1 false alarm in 19 real upgrades. The closest existing tool caught 8, with 3 false alarms.",
    stats: [
      { value: "10/11", label: "bad updates caught" },
      { value: "1/19", label: "false alarms" },
      { value: "0/18", label: "fake secrets leaked" },
    ],
  },
  "fin-ai": {
    tagline: "A stock research agent that can’t slip in a number it never looked up.",
    problem: "An AI report can look perfect and still contain an invented number.",
    built: "A terminal agent where the model writes the words, Python does the maths, and code checks every number and source.",
    result: "143 of 150 test cases ran to a finished report, with a median time of 45.7 seconds.",
    stats: [
      { value: "143/150", label: "runs finished" },
      { value: "9", label: "tools" },
      { value: "45.7 s", label: "median time" },
    ],
  },
  "lora-reproduction": {
    tagline: "Fine-tuning a language model on a laptop by training 0.7% of it.",
    problem: "Full fine-tuning updates all 124.6 million weights and saves a 498.7 MB file for every task.",
    built: "My own LoRA layer in PyTorch, matched against Hugging Face PEFT, and 27 experiments to measure it.",
    result: "On SST-2 it scored 92.8% against 93.0% for full training, with 99.29% fewer weights to train.",
    stats: [
      { value: "99.29%", label: "fewer weights to train" },
      { value: "3.57 MB", label: "per task, not 498.7" },
      { value: "3.5x", label: "faster on SST-2" },
    ],
  },
  "movie-recommendation-system": {
    tagline: "Pick up to five films you love and get a list of what to watch next.",
    problem: "A popularity list shows everyone the same films.",
    built: "Four models search 86,007 films, their lists are merged, and a fifth model puts the best 300 in order.",
    result: "Ranking quality (NDCG@10) rose 57% over a popularity baseline, from 0.179 to 0.282.",
    stats: [
      { value: "+57%", label: "better than popularity" },
      { value: "31.9M", label: "ratings" },
      { value: "26.7 ms", label: "median model time" },
    ],
  },
  "document-qa-chatbot": {
    tagline: "Ask your documents. Get the answer with its page number.",
    problem: "Chatbots answer questions about a document even when the document doesn’t say.",
    built: "Two searches merged into one, a model that sees only the passages found, and code that checks every cited page.",
    result: "All 10 test questions passed: 8 answers cited the right page, and 2 trick questions were turned down.",
    stats: [
      { value: "10/10", label: "test questions passed" },
      { value: "1.2–1.3 s", label: "to the first word" },
      { value: "209", label: "unit tests" },
    ],
  },
};
