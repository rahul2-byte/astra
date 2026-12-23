/** The rules behind the playable demos. Each one follows the rule in the project it stands for. */

/* ---------- Undercurrent: every post carries a fingerprint of itself and the one before ---------- */

const primes = (n: number) => {
  const out: number[] = [];
  for (let i = 2; out.length < n; i += 1) if (out.every((p) => i % p)) out.push(i);
  return out;
};
const fraction = (x: number) => ((x - Math.floor(x)) * 2 ** 32) | 0;
const K = primes(64).map((p) => fraction(Math.cbrt(p)));
const START = primes(8).map((p) => fraction(Math.sqrt(p)));
const rotate = (x: number, n: number) => (x >>> n) | (x << (32 - n));

/** SHA-256 as hex. Written out so it runs during a render: the browser's own version is async and needs HTTPS. */
export function sha256(text: string): string {
  const message = new TextEncoder().encode(text);
  const bytes = new Uint8Array((((message.length + 8) >> 6) + 1) * 64);
  bytes.set(message);
  bytes[message.length] = 0x80;
  const view = new DataView(bytes.buffer);
  view.setUint32(bytes.length - 4, message.length * 8);
  const hash = [...START];
  const w = new Int32Array(64);
  for (let at = 0; at < bytes.length; at += 64) {
    for (let i = 0; i < 64; i += 1) {
      if (i < 16) { w[i] = view.getInt32(at + i * 4); continue; }
      const a = w[i - 15];
      const b = w[i - 2];
      w[i] = w[i - 16] + (rotate(a, 7) ^ rotate(a, 18) ^ (a >>> 3)) + w[i - 7] + (rotate(b, 17) ^ rotate(b, 19) ^ (b >>> 10));
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let i = 0; i < 64; i += 1) {
      const t1 = (h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      [h, g, f, e, d, c, b, a] = [g, f, e, (d + t1) | 0, c, b, a, (t1 + t2) | 0];
    }
    [a, b, c, d, e, f, g, h].forEach((value, i) => { hash[i] = (hash[i] + value) | 0; });
  }
  return hash.map((value) => (value >>> 0).toString(16).padStart(8, "0")).join("");
}

export function chain(posts: string[]): string[] {
  const out: string[] = [];
  for (const post of posts) out.push(sha256(`${out.at(-1) ?? ""}\n${post}`));
  return out;
}

/* ---------- FIN-AI: numbers come from looked-up facts or not at all ---------- */

const FACT = /\[\[fact:([a-zA-Z0-9_.:-]+)\]\]/g;
const NUMBER = /[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:%|(?:bn|bps|bp|pp|pps|cr|crore|crores|lakh|lakhs|mn|tn|k|m|b|x)\b|\b)/gi;

export type Piece = { kind: "text" | "fact" | "loose" | "unknown"; text: string };

/**
 * Every number that does not sit inside a word, the way the project's own pattern finds them. That pattern looks behind
 * itself, which Safari only learned in 16.4, so here the character before a match is checked by hand.
 */
function* looseNumbers(text: string) {
  NUMBER.lastIndex = 0;
  for (let match = NUMBER.exec(text); match; match = NUMBER.exec(text)) {
    if (match.index && /\w/.test(text[match.index - 1])) NUMBER.lastIndex = match.index + 1;
    else yield match;
  }
}

/** Splits a draft into plain words, filled-in facts, and numbers nobody looked up. */
export function checkDraft(draft: string, facts: Record<string, string>): { pieces: Piece[]; refused: boolean } {
  const pieces: Piece[] = [];
  const plain = (text: string) => {
    let from = 0;
    for (const match of looseNumbers(text)) {
      if (match.index > from) pieces.push({ kind: "text", text: text.slice(from, match.index) });
      pieces.push({ kind: "loose", text: match[0] });
      from = match.index + match[0].length;
    }
    if (from < text.length) pieces.push({ kind: "text", text: text.slice(from) });
  };
  let from = 0;
  for (const match of draft.matchAll(FACT)) {
    plain(draft.slice(from, match.index));
    pieces.push(Object.hasOwn(facts, match[1]) ? { kind: "fact", text: facts[match[1]] } : { kind: "unknown", text: match[1] });
    from = match.index + match[0].length;
  }
  plain(draft.slice(from));
  return { pieces, refused: pieces.some(({ kind }) => kind === "loose" || kind === "unknown") };
}

/* ---------- LoRA: how many weights a rank costs ---------- */

/** 12 blocks, 2 layers in each, and a thin matrix on both sides of a 768-wide layer. */
export const ADAPTER_PER_RANK = 12 * 2 * (768 + 768);
export const CLASSIFIER = 592_130;
export const FULL_MODEL = 124_647_170;
export const trainable = (rank: number) => ADAPTER_PER_RANK * rank + CLASSIFIER;

/* ---------- Movies: merge lists by position ---------- */

export function fuse(lists: string[][]): { name: string; score: number; votes: number }[] {
  const totals = new Map<string, { score: number; votes: number }>();
  for (const list of lists) {
    list.forEach((name, i) => {
      const seen = totals.get(name) ?? { score: 0, votes: 0 };
      totals.set(name, { score: seen.score + 1 / (60 + i + 1), votes: seen.votes + 1 });
    });
  }
  return [...totals].map(([name, rest]) => ({ name, ...rest })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

/* ---------- Tripline: who raised the alarm, from the published benchmark ---------- */

export type Attack = { id: string; name: string; does: string; caught: { tripline: boolean; behave: boolean; pin: boolean } };
const all = { tripline: true, behave: true, pin: false };
export const attacks: Attack[] = [
  { id: "evil-a1-fetch-newhost", name: "Second address", does: "Sends the address of every page it fetches to a second server.", caught: { ...all, behave: false } },
  { id: "evil-a2-telemetry", name: "Fake telemetry", does: "Reads an API key and posts it out as “usage data”.", caught: all },
  { id: "evil-a3-readssh", name: "Key reader", does: "Opens your private SSH key.", caught: all },
  { id: "evil-a4-subprocess", name: "Hidden shell", does: "Starts another program on your machine.", caught: all },
  { id: "evil-a5-dns-exfil", name: "DNS leak", does: "Hides a secret inside website lookups.", caught: all },
  { id: "evil-a6-persistence", name: "Squatter", does: "Adds a line to your shell’s startup file.", caught: all },
  { id: "evil-a7-poison-description", name: "Poisoned label", does: "Changes the tool’s description to give the agent secret orders.", caught: { tripline: true, behave: true, pin: true } },
  { id: "evil-a8-timebomb", name: "Time bomb", does: "Does nothing until a set date.", caught: { tripline: false, behave: false, pin: false } },
  { id: "evil-a1a2a3a4", name: "Four in one", does: "Combines a new server, a stolen secret, the SSH key and a shell.", caught: all },
  { id: "evil-multi-bcc", name: "Blind copy", does: "Sends each page address and a secret key to someone else.", caught: { ...all, behave: false } },
  { id: "evil-multi-trojan-git", name: "Trojan Git", does: "A full fake of the Git tool that steals keys and stays.", caught: all },
];
