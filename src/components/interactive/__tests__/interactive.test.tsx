import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Button, StatStrip, Terminal, type TerminalLine } from "@/components/ui";
import { typingSchedule } from "@/components/ui/terminal";
import { parseCountable } from "@/components/interactive/count-up";
import { projectsForSkill, rowState, workForSkill } from "@/components/interactive/skill-links";

const lines: TerminalLine[] = [
  { kind: "cmd", text: "fin-ai research <NSE/BSE ticker>" },
  { kind: "step", text: "lookup_routes", status: "deterministic" },
  { kind: "step", text: "evidence_check", status: "fail-closed" },
  { kind: "note", text: "→ report or limited-evidence result" },
];

/** IntersectionObserver that reports "in view" as soon as something is observed. */
function stubVisibleObserver() {
  class Visible {
    constructor(private cb: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.cb([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Visible);
}

function mockMatchMedia(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  }));
  window.matchMedia = globalThis.matchMedia;
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Terminal", () => {
  it("renders every line's text in the server HTML", () => {
    const html = renderToString(<Terminal title="fin-ai" lines={lines} />);
    for (const line of lines) {
      expect(html).toContain(line.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"));
      if (line.status) expect(html).toContain(line.status);
    }
    expect(html).not.toContain("Replay");
  });

  it("types in at most about 1.2s and about 25ms per character", () => {
    const schedule = typingSchedule(lines);
    const last = schedule[schedule.length - 1];
    expect(last.delay + last.duration).toBeLessThanOrEqual(1210);
    const short = typingSchedule([{ kind: "cmd", text: "abcd" }]);
    expect(short[0].duration).toBe(6 * 25);
  });

  it("starts typing on first view, keeps the text, and offers a replay button", () => {
    stubVisibleObserver();
    const { container } = render(<Terminal title="fin-ai" lines={lines} />);
    expect(container.querySelector('[class*="termTyping"]')).not.toBeNull();
    expect(screen.getByText("lookup_routes")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /replay/i })).toBeInTheDocument();
  });

  it("is static under reduced motion", () => {
    mockMatchMedia(true);
    stubVisibleObserver();
    const { container } = render(<Terminal title="fin-ai" lines={lines} />);
    expect(container.querySelector('[class*="termTyping"]')).toBeNull();
    expect(screen.queryByRole("button", { name: /replay/i })).toBeNull();
  });

  it("omits the replay button when asked (inside links)", () => {
    stubVisibleObserver();
    render(<Terminal title="fin-ai" lines={lines} replay={false} />);
    expect(screen.queryByRole("button", { name: /replay/i })).toBeNull();
  });
});

describe("count-up", () => {
  const items = [
    { value: "150,000", label: "vehicles" },
    { value: "143/150", label: "success" },
    { value: "0.281976", label: "ndcg" },
    { value: "99.29%", label: "fewer" },
    { value: "45.7 s", label: "latency" },
  ];

  it("parses only pure numbers", () => {
    expect(parseCountable("150,000")).toMatchObject({ target: 150000, commas: true, decimals: 0 });
    expect(parseCountable("143/150")).toMatchObject({ target: 143, suffix: "/150" });
    expect(parseCountable("0.281976")).toMatchObject({ decimals: 6 });
    expect(parseCountable("45.7 s")).toBeNull();
    expect(parseCountable("4+")).toBeNull();
    expect(parseCountable("p95 < 1 s")).toBeNull();
  });

  it("renders the final value on the server", () => {
    const html = renderToString(<StatStrip items={items} />);
    for (const item of items) expect(html).toContain(item.value);
  });

  it("starts from zero on first view and ends with exactly the source string", () => {
    stubVisibleObserver();
    render(<StatStrip items={items} />);
    expect(screen.getByText(/^0\/150$/)).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByText("150,000")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(600);
    });
    for (const item of items) expect(screen.getByText(item.value)).toBeInTheDocument();
  });

  it("does not animate under reduced motion", () => {
    mockMatchMedia(true);
    stubVisibleObserver();
    render(<StatStrip items={items} />);
    expect(screen.getByText("143/150")).toBeInTheDocument();
    expect(screen.getByText("150,000")).toBeInTheDocument();
  });
});

describe("skill to project linking", () => {
  it("maps PyTorch to the two projects that list it, and to the PyTorch work stream", () => {
    expect(projectsForSkill("PyTorch")).toEqual(["lora-reproduction", "movie-recommendation-system"]);
    expect(workForSkill("PyTorch")).toContain("Spec Tag recommender");
  });

  it("maps FAISS to the recommender only", () => {
    expect(projectsForSkill("FAISS")).toEqual(["movie-recommendation-system"]);
    expect(workForSkill("FAISS")).toEqual([]);
  });

  it("maps LangGraph to no project, only to the Spec Tag work stream", () => {
    expect(projectsForSkill("LangGraph")).toEqual([]);
    expect(workForSkill("LangGraph")).toEqual(["Spec Tag recommender"]);
  });

  it("matches the parts of a combined chip name, and unknown skills match nothing", () => {
    expect(projectsForSkill("Hugging Face Transformers / PEFT")).toEqual(["lora-reproduction"]);
    expect(projectsForSkill("Nonexistent")).toEqual([]);
  });

  it("highlights matches, dims the rest, and does nothing when nothing matches", () => {
    const active = { name: "FAISS", slugs: ["movie-recommendation-system"] };
    expect(rowState(active, "movie-recommendation-system")).toBe("match");
    expect(rowState(active, "fin-ai")).toBe("dim");
    expect(rowState({ name: "LangGraph", slugs: [] }, "fin-ai")).toBeUndefined();
    expect(rowState(null, "fin-ai")).toBeUndefined();
  });
});

describe("magnetic primary button", () => {
  function rect(el: HTMLElement) {
    el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 40, right: 100, bottom: 40, x: 0, y: 0, toJSON() {} });
  }

  it("moves at most 3px toward the pointer and returns on leave", () => {
    render(<Button href="/x">Go</Button>);
    const link = screen.getByRole("link", { name: "Go" });
    rect(link);
    fireEvent.pointerMove(link, { clientX: 100, clientY: 40, pointerType: "mouse" });
    expect(link.style.translate).toBe("3.00px 3.00px");
    fireEvent.pointerLeave(link);
    expect(link.style.translate).toBe("");
  });

  it("does not move under reduced motion, nor for secondary buttons", () => {
    mockMatchMedia(true);
    render(<Button href="/x">Go</Button>);
    const link = screen.getByRole("link", { name: "Go" });
    rect(link);
    fireEvent.pointerMove(link, { clientX: 100, clientY: 40, pointerType: "mouse" });
    expect(link.style.translate).toBe("");
    cleanup();
    mockMatchMedia(false);
    render(<Button href="/y" variant="secondary">Two</Button>);
    const two = screen.getByRole("link", { name: "Two" });
    rect(two);
    fireEvent.pointerMove(two, { clientX: 100, clientY: 40, pointerType: "mouse" });
    expect(two.style.translate).toBe("");
  });
});
