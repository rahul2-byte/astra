import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BackgroundGrid from "../background-grid";

// Records every 2D-context method call so the render loop can be asserted on.
const calls: string[] = [];
let rafQueue: FrameRequestCallback[] = [];
let rafSeq = 0;
const hadRaf = typeof globalThis.requestAnimationFrame === "function";
const realRaf = globalThis.requestAnimationFrame;
const realCancel = globalThis.cancelAnimationFrame;

beforeEach(() => {
  calls.length = 0;
  rafQueue = [];
  const ctx = new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === "strokeStyle" || prop === "fillStyle" || prop === "lineWidth") return "";
        return () => {
          calls.push(String(prop));
        };
      },
      set() {
        return true;
      },
    },
  ) as unknown as CanvasRenderingContext2D;
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx);
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) => {
    rafQueue.push(cb);
    return ++rafSeq;
  };
  globalThis.cancelAnimationFrame = () => {};
});

afterEach(() => {
  vi.restoreAllMocks();
  if (hadRaf) {
    globalThis.requestAnimationFrame = realRaf;
    globalThis.cancelAnimationFrame = realCancel;
  } else {
    delete (globalThis as { requestAnimationFrame?: unknown }).requestAnimationFrame;
    delete (globalThis as { cancelAnimationFrame?: unknown }).cancelAnimationFrame;
  }
});

const flush = (frames: number) => {
  for (let i = 0; i < frames; i += 1) {
    const queue = rafQueue;
    rafQueue = [];
    for (const cb of queue) cb(performance.now() + i * 16);
  }
};

describe("BackgroundGrid canvas", () => {
  it("renders a fixed aria-hidden canvas and blits the static layer every frame", () => {
    const { container, unmount } = render(<BackgroundGrid variant="hex" />);
    const canvas = container.querySelector("canvas");
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveAttribute("data-variant", "hex");
    flush(3);
    expect(calls).toContain("drawImage");
    expect(calls).toContain("stroke");
    unmount();
  });

  it("tracks the pointer lens and draws a ripple ring on pointerdown", () => {
    const { unmount } = render(<BackgroundGrid variant="hex" />);
    flush(2);
    fireEvent(window, new MouseEvent("pointermove", { clientX: 200, clientY: 200 }));
    flush(3);
    expect(calls).toContain("drawImage");
    calls.length = 0;
    fireEvent(window, new MouseEvent("pointerdown", { clientX: 200, clientY: 200 }));
    flush(3);
    expect(calls).toContain("arc");
    unmount();
  });

  it("builds and draws the penrose variant without errors", () => {
    const { container, unmount } = render(<BackgroundGrid variant="penrose" />);
    expect(container.querySelector("canvas")).toHaveAttribute("data-variant", "penrose");
    flush(3);
    expect(calls).toContain("drawImage");
    expect(calls).toContain("stroke");
    unmount();
  });

  it("paints the static layer on first render, before any pointer event", () => {
    const { unmount } = render(<BackgroundGrid variant="penrose" />);
    expect(calls).toContain("drawImage");
    unmount();
  });

  it("subtracts a quiet-zone mask for [data-bg-quiet] elements", () => {
    const el = document.createElement("p");
    el.setAttribute("data-bg-quiet", "");
    el.getBoundingClientRect = () => ({ left: 100, top: 100, right: 400, bottom: 300, width: 300, height: 200, x: 100, y: 100, toJSON: () => ({}) });
    document.body.appendChild(el);
    const { unmount } = render(<BackgroundGrid variant="penrose" />);
    flush(2);
    expect(calls.filter((c) => c === "drawImage").length).toBeGreaterThan(2);
    expect(calls).toContain("fillRect");
    unmount();
    el.remove();
  });

  it("stops cleanly on unmount", () => {
    const { unmount } = render(<BackgroundGrid variant="hex" />);
    flush(2);
    unmount();
    fireEvent(window, new MouseEvent("pointermove", { clientX: 10, clientY: 10 }));
    flush(2);
  });
});
