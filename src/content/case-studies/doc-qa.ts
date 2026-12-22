import type { CaseStudy } from "./types";

export const docQa: CaseStudy = {
  commit: "16cc15f4bf71010422b11502d21383583972564d",
  stats: [
    { value: "10/10", label: "evaluation questions passed", accent: true },
    { value: "8/8", label: "answers citing an expected page" },
    { value: "2/2", label: "unanswerable questions refused" },
    { value: "209", label: "unit tests" },
  ],
  accentColumn: 2,
  background: [
    "Ask a chatbot about a long PDF and it will usually answer, whether or not the answer is in there. You then have to read the PDF anyway to find out.",
    "This one has to show the page. If it can’t, it says it couldn’t find the answer.",
  ],
  steps: [
    { title: "Cut the documents into passages", text: "Text is split into 800-character pieces that overlap by 100. A piece never crosses a page break, so every piece has one exact page to cite.", source: "README.md" },
    { title: "Search two ways", text: "A keyword search I wrote (BM25) finds exact terms such as RC.RP. A vector search running on your own machine finds the same idea in other words. The two lists are merged by position.", source: "src/retrieve.py" },
    { title: "Ask the model with only those passages", text: "The best 8 passages go in for a detailed answer, or 4 for a brief one. Document text is marked as data, so an instruction hidden inside a PDF isn’t treated as one.", source: "src/answer.py#L252-L277" },
    { title: "Check every citation in code", text: "Each cited file and page must match a passage that was really retrieved. Invalid citations are removed. An answer with none left is thrown away.", source: "src/answer.py#L301-L312" },
    { title: "Show the page", text: "Each citation opens the original PDF at that page. A separate console lets the owner add documents, rebuild the index and see which questions got no answer.", source: "README.md" },
  ],
  excerpt: {
    title: "Don’t trust the citation, look it up",
    note: "The model can invent a page number as easily as a fact. This compares each one with the passages it was given.",
    source: "src/answer.py#L305-L312",
    code: `    known = {(c.source, c.page) for c in chunks}
    valid: list[tuple[str, int]] = []
    invalid: list[tuple[str, int]] = []
    for cite in extract_citations(text):
        bucket = valid if cite in known else invalid
        if cite not in bucket:
            bucket.append(cite)
    return valid, invalid`,
  },
  shots: [
    { kind: "image", src: "/images/projects/doc-qa-refusal.png", width: 790, height: 380, alt: "Asked “What is the capital of France?”, the chatbot replies “I couldn’t find this in the documents.” and suggests three questions it can answer.", caption: "It surely knows the capital of France. It isn’t in the documents, so it won’t say." },
    { kind: "image", src: "/images/projects/doc-qa-source.png", width: 1280, height: 720, alt: "The NIST Cybersecurity Framework PDF, opened at page 31 from a citation in the chat.", caption: "Clicking a citation opens the PDF at the cited page." },
    { kind: "image", src: "/images/projects/doc-qa-console.png", width: 1280, height: 720, wide: true, alt: "The owner console: three recent questions with their outcome, time taken and cited pages, above a box for previewing what a question would retrieve.", caption: "The owner’s console: what people asked, whether it was answered, how long it took and which pages were cited." },
  ],
  tables: [
    {
      title: "The ten questions",
      caption: "Three public NIST documents, run on 11 November 2026 with Claude Haiku 5.5.",
      headings: ["Question", "Outcome", "Pages cited"],
      rows: [
        ["What are the four core functions of the AI RMF 1.0?", "Answered", "25, 8, 37"],
        ["Which characteristics does the AI RMF list for trustworthy AI systems?", "Answered", "17"],
        ["How many Functions does the CSF 2.0 define, and what are they?", "Answered", "8, 10, 20"],
        ["What are the four Tiers of the CSF 2.0 and their names?", "Answered", "31, 29"],
        ["Under which CSF 2.0 Function is the category Incident Recovery Plan Execution (RC.RP) located?", "Answered", "27, 20, 9"],
        ["What are the five Functions of the NIST Privacy Framework 1.0?", "Answered", "11, 22"],
        ["Does the NIST Privacy Framework describe itself as a voluntary tool?", "Answered", "2, 5"],
        ["Is the AI RMF described as voluntary and use-case agnostic?", "Answered", "7, 26"],
        ["What fines does the NIST Privacy Framework prescribe for organizations that violate GDPR Article 83?", "Refused", "none"],
        ["What minimum number of staff must an organization employ for a Chief Privacy Officer role under the NIST Privacy Framework?", "Refused", "none"],
      ],
      note: "The last two are traps. They sound like they belong in the documents, and the right answer is to refuse.",
      source: "eval/results/latest.txt",
      accentColumn: 1,
    },
  ],
  hardParts: [
    { title: "The first word took almost four seconds", found: "The model was reasoning silently before it wrote anything, so the first token took about 3.4 to 3.9 seconds.", did: "Turned that step off by default. The first token now takes about 1.2 to 1.3 seconds, and the evaluation still passes 10 of 10.", source: "README.md" },
    { title: "“Compare A and B” found only A", found: "One search for a comparison can fill up with passages about one side.", did: "Comparison questions are split, each side gets its own search, and the results are taken in turns.", source: "src/answer.py#L382-L398" },
    { title: "Follow-ups make no sense alone", found: "“Which of those covers recovery?” has nothing to search for.", did: "The question is first rewritten to stand alone using the recent chat, and the interface shows what it searched for.", source: "README.md" },
  ],
  limits: [
    "Ten questions on three documents is a smoke test, not a benchmark.",
    "The check proves that the cited page was retrieved. It does not prove that the page supports the sentence.",
    "It can’t read scanned PDFs, because there is no text recognition.",
    "It runs on your own machine and has no login.",
  ],
  run: {
    note: "Needs uv and an API key for a model. The search and its index run locally.",
    commands: `git clone https://github.com/rahul2-byte/rag-document-chatbot.git && cd rag-document-chatbot
uv sync
cp .env.example .env    # then put your OPENROUTER_API_KEY in .env
uv run python -m src.ingest
uv run --env-file .env python -m src.app      # open http://127.0.0.1:7860`,
    source: "README.md",
  },
  receipts: [
    { claim: "10 of 10 questions passed", quote: "TOTAL: 10/10", source: "eval/results/latest.txt" },
    { claim: "8 of 8 answers cited an expected page", quote: "Answerable with correct citations: 8/8", source: "eval/results/latest.txt" },
    { claim: "2 of 2 trap questions refused", quote: "Unanswerable refused: 2/2", source: "eval/results/latest.txt" },
    { claim: "No valid citation, no answer", quote: "an answer with no valid citation is rejected.", source: "README.md" },
    { claim: "First token in 1.2–1.3 s, down from 3.4–3.9 s", quote: "it cut time-to-first-token from about 3.4–3.9 s to about 1.2–1.3 s, with the eval still 10/10.", source: "README.md" },
    { claim: "209 unit tests", quote: "uv run pytest -q # 209 unit tests", source: "README.md" },
  ],
};
