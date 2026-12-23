import { fireEvent, render, screen } from "@testing-library/react";
import { GridSwitcher, LabGridSwitcher, resolveGridVariant } from "../grid-switcher";

// Node's built-in localStorage is unavailable without --localstorage-file and
// shadows jsdom's, so install a small in-memory Storage when it is missing.
const mem = new Map<string, string>();
(() => {
  let works = false;
  try {
    window.localStorage.setItem("__probe__", "1");
    window.localStorage.removeItem("__probe__");
    works = true;
  } catch {
    works = false;
  }
  if (!works) {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (k: string) => (mem.has(k) ? (mem.get(k) as string) : null),
        setItem: (k: string, v: string) => void mem.set(k, String(v)),
        removeItem: (k: string) => void mem.delete(k),
        clear: () => mem.clear(),
        key: (i: number) => [...mem.keys()][i] ?? null,
        get length() {
          return mem.size;
        },
      },
    });
  }
})();

describe("resolveGridVariant", () => {
  it("prefers the ?grid= param over localStorage, then defaults to penrose", () => {
    expect(resolveGridVariant("?grid=penrose", null)).toBe("penrose");
    expect(resolveGridVariant("?grid=hex", "penrose")).toBe("hex");
    expect(resolveGridVariant("?grid=penrose", "hex")).toBe("penrose");
    expect(resolveGridVariant("", "penrose")).toBe("penrose");
    expect(resolveGridVariant("", "hex")).toBe("hex");
    expect(resolveGridVariant("", null)).toBe("penrose");
  });

  it("ignores values that are not hex or penrose", () => {
    expect(resolveGridVariant("?grid=bogus", "penrose")).toBe("penrose");
    expect(resolveGridVariant("?grid=bogus", "bogus")).toBe("penrose");
    expect(resolveGridVariant("?grid=", null)).toBe("penrose");
    expect(resolveGridVariant("?other=1", "penrose")).toBe("penrose");
  });
});

describe("GridSwitcher (site)", () => {
  it("renders only the penrose canvas with no toggle UI, even with ?grid=hex", () => {
    window.history.pushState({}, "", "/?grid=hex");
    render(<GridSwitcher />);
    expect(document.querySelector("canvas")).toHaveAttribute("data-variant", "penrose");
    expect(screen.queryByRole("radiogroup")).toBeNull();
    window.history.pushState({}, "", "/");
  });
});

describe("LabGridSwitcher", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, "", "/");
  });

  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders an aria-hidden fixed canvas and a radiogroup, defaulting to penrose", () => {
    render(<LabGridSwitcher />);
    const canvas = document.querySelector("canvas");
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveAttribute("data-variant", "penrose");
    expect(screen.getByRole("radiogroup", { name: "Background grid" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Hex" })).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("radio", { name: "Penrose" })).toHaveAttribute("aria-checked", "true");
  });

  it("resolves the variant from ?grid=penrose", () => {
    window.history.pushState({}, "", "/?grid=penrose");
    render(<LabGridSwitcher />);
    expect(screen.getByRole("radio", { name: "Penrose" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Hex" })).toHaveAttribute("aria-checked", "false");
    expect(document.querySelector("canvas")).toHaveAttribute("data-variant", "penrose");
  });

  it("resolves the variant from localStorage when there is no param", () => {
    window.localStorage.setItem("bg-grid", "penrose");
    render(<LabGridSwitcher />);
    expect(screen.getByRole("radio", { name: "Penrose" })).toHaveAttribute("aria-checked", "true");
    expect(document.querySelector("canvas")).toHaveAttribute("data-variant", "penrose");
  });

  it("lets ?grid=hex override a stored penrose choice", () => {
    window.localStorage.setItem("bg-grid", "penrose");
    window.history.pushState({}, "", "/?grid=hex");
    render(<LabGridSwitcher />);
    expect(screen.getByRole("radio", { name: "Hex" })).toHaveAttribute("aria-checked", "true");
  });

  it("switches variant and persists the choice on click", () => {
    render(<LabGridSwitcher />);
    fireEvent.click(screen.getByRole("radio", { name: "Penrose" }));
    expect(screen.getByRole("radio", { name: "Penrose" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Hex" })).toHaveAttribute("aria-checked", "false");
    expect(document.querySelector("canvas")).toHaveAttribute("data-variant", "penrose");
    expect(window.localStorage.getItem("bg-grid")).toBe("penrose");

    fireEvent.click(screen.getByRole("radio", { name: "Hex" }));
    expect(screen.getByRole("radio", { name: "Hex" })).toHaveAttribute("aria-checked", "true");
    expect(window.localStorage.getItem("bg-grid")).toBe("hex");
  });
});
