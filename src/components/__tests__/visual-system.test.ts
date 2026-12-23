import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

/** WCAG contrast of two hex colours. */
function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((at) => {
      const c = parseInt(hex.slice(at, at + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("pixel art on paper", () => {
  it("keeps every text colour readable on its paper in both themes", () => {
    const css = read("src/app/globals.css");
    const tokens = (block: string) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map(([, name, value]) => [name, value]));
    const light = tokens(css.slice(css.indexOf(":root {"), css.indexOf(':root[data-theme="dark"]')));
    const dark = { ...light, ...tokens(css.slice(css.indexOf(':root[data-theme="dark"]'), css.indexOf("@media"))) };

    expect(light.bg).not.toBe(dark.bg);
    for (const t of [light, dark]) {
      for (const [ink, paper] of [
        ["ink", "bg"], ["ink", "surface"], ["ink", "marker"], ["ink-muted", "bg"], ["ink-muted", "surface"], ["ink-muted", "surface-2"],
        ["muted-2", "surface"], ["accent-text", "bg"], ["accent-text", "surface"], ["accent-text", "surface-2"], ["accent-ink", "accent"], ["caveat", "surface"], ["muted-2", "bar-tint"], ["accent-text", "bar-tint"],
        ["paper-green-ink", "paper-green"], ["paper-last-ink", "paper-last"], ["paper-last-muted", "paper-last"], ["paper-last-accent", "paper-last"],
        ["ink", "note-1"], ["ink", "note-2"], ["ink", "note-3"], ["ink", "note-4"],
      ]) expect(contrast(t[ink], t[paper]), `${ink} on ${paper}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("uses only characters the cut-down font files hold", () => {
    // Punctuation in the files, then arrows and marks left to the visitor's own fonts. See "Fonts" in the README.
    const known = new Set("\u00a0¢©±·×é–—‘’“”…↑↓−" + "←→↗↻✓✕");
    const files = readdirSync(join(process.cwd(), "src"), { recursive: true, encoding: "utf8" });
    for (const file of files.filter((name) => /\.(tsx?|css|json)$/.test(name) && !name.includes("__tests__"))) {
      const unknown = [...read(join("src", file))].filter((char) => char > "~" && !known.has(char));
      expect(unknown, file).toEqual([]);
    }
  });

  it("uses the pixel/mono/sans font stacks and accessible motion states", () => {
    const css = read("src/app/globals.css");
    const layout = read("src/app/layout.tsx");

    expect(css).toContain("--font-sans-stack");
    expect(css).toContain("--font-pixel-stack");
    expect(css).toContain("--font-mono-stack");

    // Base styles: squared paper on the body, a visible focus ring, coarse-pointer tap targets.
    expect(css).toMatch(/body\s*{[^}]*background-color:\s*var\(--bg\)/);
    expect(css).toMatch(/:focus-visible\s*{\s*outline:\s*3px solid var\(--accent-text\)/);
    expect(css).toContain("pointer: coarse");
    expect(css).toContain("44px");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain("forced-colors: active");
    expect(css).toMatch(/\d+svh/);
    expect(css).not.toMatch(/\d\s*vh\b/);

    expect(layout).toContain("next/font/google");
    expect(layout).toContain("fonts/Jersey25-400.woff2");
    expect(layout).not.toContain("Pixelify_Sans");
    expect(layout).toContain("fonts/JetBrainsMono-400.woff2");
    expect(layout).toContain("Inter");
    expect(layout).toContain('variable: "--font-pixel"');
    expect(layout).toContain('variable: "--font-mono"');
    expect(layout).toContain('variable: "--font-sans"');
    expect(layout).not.toContain("Jersey_15");
    expect(layout).not.toContain("Arimo");
    expect(layout).not.toContain("DotGothic16");
    expect(layout).toContain("skip-link");
  });

  it("mounts the paper and sets the theme before first paint", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain("<Paper />");
    expect(layout).toContain("themeScript");
    expect(layout).toContain("suppressHydrationWarning");
  });

  it("draws the grid on one animation loop with a DPR cap and reduced-motion support", () => {
    const grid = read("src/components/bg-grid/background-grid.tsx");
    expect(grid).toContain("Math.min(window.devicePixelRatio");
    expect(grid).toContain("prefers-reduced-motion");
    expect(grid).toContain("document.hidden");
  });

  it("never hides content while waiting for a scroll reveal", () => {
    const css = read("src/app/globals.css");
    expect(css).not.toContain(".pending");
    expect(css).not.toContain("data-reveal");
  });

  it("keeps the previous profile introduction and Intangles experience", () => {
    const home = read("src/components/home-page.tsx");
    expect(home).toContain("Hi, I’m Rahul.");
    expect(read("src/content/site.ts")).toContain("Intangles");
  });
});
