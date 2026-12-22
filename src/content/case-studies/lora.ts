import type { CaseStudy } from "./types";

export const lora: CaseStudy = {
  commit: "d2b1f735d858f79d586a6eedcfc4d1391466ab4b",
  stats: [
    { value: "99.29%", label: "fewer weights to train", accent: true },
    { value: "3.57 MB", label: "per task, down from 498.7 MB" },
    { value: "3.5x", label: "faster to train on SST-2" },
    { value: "27", label: "experiments, all from saved runs" },
  ],
  accentColumn: 1,
  background: [
    "LoRA (low-rank adaptation) keeps a trained model frozen and learns a small correction beside some of its layers. It is how many people fine-tune large models on modest hardware.",
    "I wanted to understand it properly. So I wrote the layer myself, instead of importing it, and tested it on a laptop GPU with 6 GB of memory.",
  ],
  steps: [
    { title: "Freeze RoBERTa", text: "None of the original 124 million weights change. Only the adapters and a small classifier on top are trained.", source: "docs/architecture.md" },
    { title: "Add two thin matrices beside each target layer", text: "Every query and value layer gets a pair of matrices of rank 8. Twelve blocks, two layers each and 768-wide weights come to 294,912 adapter values. The classifier adds 592,130.", source: "docs/results.md" },
    { title: "Start from exactly the original model", text: "One matrix starts random and the other starts at zero, so the correction is zero on the first step. The adapted model begins as the same model.", source: "src/lora_study/lora.py#L67-L69" },
    { title: "Train three ways on equal terms", text: "Classifier only, everything, and LoRA. All three use the same data, three epochs, batch settings and learning rate, over three random seeds and two tasks: MRPC (do two sentences mean the same?) and SST-2 (is a review positive?).", source: "docs/results.md" },
    { title: "Check it against the library", text: "With the same weights loaded, my layer and Hugging Face PEFT gave identical outputs: the largest difference was 0.0.", source: "docs/reference_parity.md" },
    { title: "Fold it back in", text: "For use, the correction can be added into the frozen weights, leaving an ordinary layer with no extra cost per request.", source: "src/lora_study/lora.py#L84-L98" },
  ],
  excerpt: {
    title: "The whole idea in five lines",
    note: "The frozen layer runs as usual. The input also passes through the two small matrices, and the scaled result is added on.",
    source: "src/lora_study/lora.py#L78-L82",
    code: `    def forward(self, inputs: Tensor) -> Tensor:
        base_output = self.base(inputs)
        adapter_input = F.dropout(inputs, p=self.dropout, training=self.training)
        update = F.linear(F.linear(adapter_input, self.lora_a), self.lora_b)
        return base_output + self.scaling * update`,
  },
  shots: [
    { kind: "image", src: "/images/projects/lora-efficiency.png", width: 1440, height: 592, wide: true, alt: "Scatter plots compare trainable parameter counts and run times for head-only training, custom LoRA and full fine-tuning on MRPC and SST-2.", caption: "The figure the study’s own script draws from the 27 saved runs: run time against the number of trained parameters." },
  ],
  tables: [
    {
      title: "All three methods, both tasks",
      caption: "Mean ± sample standard deviation over three seeds, on the official GLUE validation sets.",
      headings: ["Task and measure", "LoRA", "Classifier only", "Full fine-tuning"],
      rows: [
        ["SST-2 accuracy", "0.9281 ± 0.0046", "0.7867 ± 0.0284", "0.9304 ± 0.0024"],
        ["MRPC accuracy", "0.6928 ± 0.0086", "0.6838 ± 0.0000", "0.8717 ± 0.0051"],
        ["MRPC F1", "0.8157 ± 0.0034", "0.8122 ± 0.0000", "0.9059 ± 0.0018"],
      ],
      note: "Every method used the same three epochs, batch settings and learning rate.",
      source: "docs/results.md",
      accentColumn: 1,
    },
    {
      title: "What each run cost",
      caption: "Mean of three seeds on one RTX 4050 laptop GPU.",
      headings: ["Measure", "LoRA", "Full fine-tuning"],
      rows: [
        ["SST-2 run time", "348.0 s", "1,204.6 s"],
        ["MRPC run time", "36.8 s", "97.5 s"],
        ["SST-2 peak GPU memory", "0.83 GiB", "2.35 GiB"],
        ["MRPC peak GPU memory", "0.92 GiB", "2.41 GiB"],
        ["Saved file per task", "3.57 MB", "498.7 MB"],
      ],
      note: "The saved file sits beside the base model, which all tasks share.",
      source: "docs/results.md",
      accentColumn: 1,
    },
  ],
  run: {
    note: "Needs Python 3.12 and uv. The first install downloads several GB of PyTorch and CUDA packages. The tests cover the layer, the injection and the checkpoints.",
    commands: `git clone https://github.com/rahul2-byte/lora-reproduction && cd lora-reproduction
UV_CACHE_DIR=.uv-cache uv sync --locked --python 3.12 --group dev
UV_CACHE_DIR=.uv-cache uv run --locked pytest tests -q
UV_CACHE_DIR=.uv-cache uv run --locked pipeline run --smoke --resume`,
    source: "README.md",
  },
  receipts: [
    { claim: "887,042 trained parameters", quote: "The rank-8 query/value configuration trained 887,042 parameters: 294,912", source: "docs/results.md" },
    { claim: "SST-2: 0.9281 against 0.9304", quote: "SST-2 Accuracy 0.7867 ± 0.0284 0.9304 ± 0.0024 0.9281 ± 0.0046", source: "docs/results.md" },
    { claim: "MRPC: 0.6928 against 0.8717", quote: "MRPC Accuracy 0.6838 ± 0.0000 0.8717 ± 0.0051 0.6928 ± 0.0086", source: "docs/results.md" },
    { claim: "3.57 MB per task", quote: "The complete LoRA task artifact was about 3.57 MB;", source: "docs/results.md" },
    { claim: "0.83 GiB of GPU memory on SST-2", quote: "SST-2 peak allocated GPU memory 2.35 GiB 0.83 GiB", source: "docs/results.md" },
    { claim: "Same output as PEFT", quote: "max_abs_error: 0.0", source: "docs/reference_parity.md" },
  ],
};
