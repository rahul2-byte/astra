import type { ProjectArticleCaseStudy } from "@/content/project-article";

export const loraCaseStudy: ProjectArticleCaseStudy = {
  meta: {
    title: "LoRA Reproduction Study",
    summary: "A custom PyTorch LoRA implementation and controlled RoBERTa-base study across MRPC and SST-2, with implementation checks and resource measurements.",
    category: "Independent ML study · parameter-efficient fine-tuning",
    role: "Independent implementation and evaluation",
    status: "Completed local study",
    stack: ["Python", "PyTorch", "Transformers", "PEFT", "RoBERTa", "MRPC", "SST-2", "CUDA"],
  },
  toc: [
    { id: "summary", label: "Summary" }, { id: "problem", label: "Study question" },
    { id: "contribution", label: "Implementation" }, { id: "study-protocol", label: "Study protocol" },
    { id: "evaluation", label: "Results" }, { id: "limitations", label: "Limitations" },
    { id: "decisions", label: "Design decisions" }, { id: "skills", label: "Implemented capabilities" },
  ],
  resources: [{ label: "View source and study notes", href: "https://github.com/rahul2-byte/lora-reproduction", description: "Implementation, configs, run artifacts, claim ledger, results, and limitations" }],
  facts: [
    { value: "27", label: "Completed runs" },
    { value: "887,042", label: "LoRA trainable parameters" },
    { value: "92.81%", label: "SST-2 validation accuracy · mean" },
  ],
  sections: [
    {
      id: "summary", eyebrow: "Study summary", title: "Measure adaptation quality separately from resource savings",
      paragraphs: [
        "I implemented LoRA adapters and transformer injection directly in PyTorch, then compared custom LoRA with head-only and full fine-tuning on FacebookAI/roberta-base using MRPC and SST-2.",
        "The study is a scaled reproduction on one RTX 4050 laptop GPU, not a rerun of the original large-model experiments. The results are mixed: custom LoRA was close to full fine-tuning on SST-2, but substantially weaker on MRPC under the shared local training configuration.",
      ],
      callout: { title: "Interpretation", body: "Parameter efficiency and task quality are separate findings. Fewer trainable parameters do not imply equivalent quality on every task." },
    },
    {
      id: "problem", eyebrow: "Study question", title: "What changes when only low-rank adapters are trainable?",
      paragraphs: ["LoRA freezes pretrained weights and learns low-rank updates at selected layers. This study checks the adapter implementation, compares downstream task results against baselines, and records parameter, memory, runtime, and artifact-size measurements."],
      bullets: ["Use head-only and full fine-tuning baselines to contextualize adapter results.", "Keep seeds, configs, data splits, checkpoints, and prediction outputs inspectable.", "Cross-check one real-model forward pass against Hugging Face PEFT."],
    },
    {
      id: "contribution", eyebrow: "Implementation", title: "Custom adapter layers, safe injection, and resumable runs",
      paragraphs: ["The custom implementation adds trainable low-rank factors to frozen RoBERTa query/value projections. The repository includes checked target-module injection, adapter initialization and merged export, training/evaluation, optimizer-boundary checkpoints, artifact-derived reports, and a PEFT comparison."],
      bullets: ["Pinned model and dataset revisions; auditable split manifests and stable prediction IDs.", "Serialized GPU runs and resume-aware checkpoints for long local experiments.", "Generated quality/resource summaries from saved run artifacts."],
    },
    {
      id: "study-protocol", eyebrow: "Study protocol", title: "27 completed runs across two GLUE tasks",
      paragraphs: ["The run set contains 18 three-seed core baseline runs across two tasks and three methods, one PEFT reference run, and eight single-seed MRPC ablations. The official training data is split into 90% training and 10% tuning; the official validation split is reserved for final local evaluation, not submitted as a GLUE test result."],
      callout: { title: "Reproducibility boundary", body: "Three seeds support local variance estimates. They do not establish universal LoRA behavior or a broad replication of the paper." },
    },
    {
      id: "evaluation", eyebrow: "Measured results", title: "Resource savings came with task-dependent quality",
      paragraphs: ["Core results are means and sample standard deviations across seeds 1, 2, and 3. Resource measurements are from the same single-GPU environment and should be read as local study measurements."],
    },
    {
      id: "limitations", eyebrow: "Limitations", title: "The MRPC result is a meaningful negative finding",
      paragraphs: ["Custom LoRA was close to full fine-tuning on SST-2, but MRPC accuracy was much lower. The MRPC adapter predicted the positive class for most or all validation examples. The shared learning rate may under-tune LoRA; method-specific tuning-budget comparisons were not completed."],
      bullets: ["A single RoBERTa-base model, two tasks, and one 6 GB laptop GPU bound the study.", "The official validation split was evaluated locally; there was no GLUE test submission.", "Ablations used one seed, and gradient/optimizer-step parity with PEFT was not established.", "GPU memory and runtime measurements are machine-specific; the task artifact still needs the base model and tokenizer."],
    },
  ],
  systemOverview: {
    id: "system-overview", eyebrow: "System overview", title: "Pinned inputs feed a controlled training and reporting path", evidence: "Code and saved run artifacts",
    paragraphs: ["A pipeline prepares pinned MRPC/SST-2 data, applies a configured training method, selects checkpoints using tuning data, evaluates the official validation split, then records predictions and resource artifacts. GPU jobs run serially on one device."],
  },
  workflow: {
    id: "training-workflow", eyebrow: "Training workflow", title: "Training, evaluation, and reporting use saved artifacts",
    paragraphs: ["The runner writes resumable checkpoints and task artifacts. Reports are regenerated from completed runs, while dataset revisions, stable IDs, hashes, and overlap audits support inspection of the evaluation inputs."],
  },
  flows: [{ title: "Local LoRA study flow", caption: "A simplified view of the implemented experiment pipeline.", lanes: [{ label: "Experiment", steps: [{ title: "Pin data", detail: "RoBERTa-base and GLUE MRPC/SST-2" }, { title: "Train", detail: "Head-only, full fine-tuning, or custom LoRA" }, { title: "Evaluate", detail: "Checkpoint selection on tuning data; final local validation" }, { title: "Report", detail: "Metrics, predictions, checkpoints, and resource profile" }] }] }],
  tables: {
    api: { title: "Study comparisons", caption: "Core quality and resource results; quality is evaluated on the official validation split.", columns: ["Measure", "Custom LoRA", "Full fine-tuning", "Scope"], rows: [] },
    evaluation: { title: "Core validation and resource results", caption: "Means ± sample standard deviation across seeds 1–3 unless noted. Local measurements on one RTX 4050; not GLUE test submissions.", columns: ["Measure", "Custom LoRA", "Full fine-tuning", "Evaluation context"], rows: [
      { Measure: "MRPC accuracy", "Custom LoRA": "0.6928 ± 0.0086", "Full fine-tuning": "0.8717 ± 0.0051", "Evaluation context": "Official validation split" },
      { Measure: "SST-2 accuracy", "Custom LoRA": "0.9281 ± 0.0046", "Full fine-tuning": "0.9304 ± 0.0024", "Evaluation context": "Official validation split" },
      { Measure: "Trainable parameters", "Custom LoRA": "887,042", "Full fine-tuning": "124,647,170", "Evaluation context": "Rank-8 query/value setup" },
      { Measure: "Task artifact size", "Custom LoRA": "3.57 MB", "Full fine-tuning": "498.7 MB", "Evaluation context": "Base model/tokenizer still required" },
      { Measure: "Peak allocated GPU memory · SST-2 mean", "Custom LoRA": "0.83 GiB", "Full fine-tuning": "2.35 GiB", "Evaluation context": "PyTorch allocated memory, one machine" },
    ] },
    decisions: { title: "Method and measurement choices", caption: "The study keeps parameter efficiency separate from task quality.", columns: ["Choice", "Reason", "Limit"], rows: [
      { Choice: "Head-only and full fine-tuning baselines", Reason: "Contextualize the adapter result", Limit: "Only two tasks and one backbone" },
      { Choice: "Three-seed core runs", Reason: "Estimate local run variation", Limit: "Not broad statistical evidence" },
      { Choice: "Official validation split for local reporting", Reason: "Hold it out from checkpoint selection", Limit: "No GLUE test submission" },
    ] },
    skills: { title: "Implemented capabilities", caption: "Capabilities visible in the linked project implementation and artifacts.", columns: ["Capability", "Evidence"], rows: [
      { Capability: "Parameter-efficient fine-tuning", Evidence: "Custom LoRA layer with frozen base weights and trainable low-rank factors" },
      { Capability: "Model integration", Evidence: "Checked target-module injection for RoBERTa query/value projections" },
      { Capability: "Experiment reliability", Evidence: "Seeded configs, resumable checkpoints, stable predictions, and hashes" },
      { Capability: "Reference checking", Evidence: "One real-model PEFT forward pass with maximum absolute error 0.0" },
    ] },
  },
};
