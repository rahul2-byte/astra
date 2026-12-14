import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("pixel-dither visual system", () => {
  it("uses the dark tokens, the pixel/mono/sans font stacks, and accessible motion states", () => {
    const css = read("src/app/globals.css");
    const layout = read("src/app/layout.tsx");

    for (const token of [
      "--bg: #0f1012",
      "--surface: #16171a",
      "--surface-2: #1c1d21",
      "--border: #2a2b30",
      "--border-strong: #3a3b41",
      "--ink: #f2f2f3",
      "--ink-muted: #a3a3a8",
      "--accent: #00ef65",
      "--accent-ink: #04140a",
      "--caveat: #ff6b4a",
      "--pink: #ff3c5e",
      "--orange: #ff8a3c",
      "--radius-sm: 6px",
      "--radius: 10px",
      "--radius-lg: 14px",
      "--content-max: clamp(1080px, 74vw, 1400px)",
      "--glass-bg: rgb(20 21 24 / 0.62)",
      "--glass-bg-strong: rgb(20 21 24 / 0.82)",
      "--glass-blur: 16px",
    ]) expect(css).toContain(token);

    // Font stacks plus legacy aliases pointing at the new next/font variables.
    expect(css).toContain("--font-sans-stack");
    expect(css).toContain("--font-pixel-stack");
    expect(css).toContain("--font-mono-stack");
    expect(css).toContain("--font-display-stack");
    expect(css).toMatch(/--font-body:\s*var\(--font-sans\)/);
    expect(css).toMatch(/--font-display:\s*var\(--font-pixel\)/);

    // Base styles: body on the bg colour with no grid texture, 2px focus ring, coarse-pointer tap targets.
    expect(css).toMatch(/body\s*{[^}]*background-color:\s*var\(--bg\)/);
    expect(css).not.toContain("background-image");
    expect(css).toMatch(/outline:\s*2px solid var\(--accent\)/);
    expect(css).toContain("outline-offset: 2px");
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

  it("makes the header and footer full-bleed, defines .glass, and fits the hero to the viewport", () => {
    const css = read("src/app/globals.css");
    const home = read("src/components/home/home.module.css");

    expect(css).not.toMatch(/\.site-content-layer\s*{[^}]*max-width/);
    expect(css).toMatch(/\.glass\s*{[^}]*backdrop-filter:\s*blur\(var\(--glass-blur\)\)/);
    expect(css).toContain("@supports not (backdrop-filter");
    expect(css).not.toMatch(/main\s+\[data-bg-quiet\]/);

    expect(home).not.toMatch(/\.(siteHeader|siteFooter)\s*{[^}]*max-width/);
    expect(home).toMatch(/\.hero\s*{[^}]*min-height:\s*calc\(100svh - var\(--header-h\)\)/);
  });

  it("mounts the interactive grid background and no old ambient layers", () => {
    const css = read("src/app/globals.css");
    const layout = read("src/app/layout.tsx");

    expect(css).not.toMatch(/ambient|hero-curve|radial-gradient\(rgb\(244 243 245/);
    expect(layout).toContain("GridSwitcher");
    expect(layout).not.toContain("PixelGarden");
    expect(layout).not.toContain("AmbientMLBackground");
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
    expect(home).toContain("Intangles");
  });
});
