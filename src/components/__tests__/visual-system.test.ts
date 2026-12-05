import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("pixel-dither visual system", () => {
  it("uses the dark tokens, pixel and body fonts, and accessible motion states", () => {
    const css = read("src/app/globals.css");
    const layout = read("src/app/layout.tsx");

    expect(css).toContain("--bg: #121114");
    expect(css).toContain("--accent: #00ef65");
    expect(css).toContain("--pink: #ff3c5e");
    expect(css).toContain("--orange: #ff8a3c");
    expect(css).toContain("--font-display-stack");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain("forced-colors: active");
    expect(css).toMatch(/\d+svh/);
    expect(css).not.toMatch(/\d\s*vh\b/);
    expect(layout).toContain("next/font/google");
    expect(layout).toContain("Arimo");
    expect(layout).toContain("Jersey_15");
    expect(layout).toContain("skip-link");
  });

  it("uses pixel art only: no math ambient layer, curves or graph paper remain", () => {
    const css = read("src/app/globals.css");
    const layout = read("src/app/layout.tsx");

    expect(css).not.toMatch(/ambient|hero-curve|radial-gradient\(rgb\(244 243 245/);
    expect(layout).toContain("PixelGarden");
    expect(layout).not.toContain("AmbientMLBackground");
  });

  it("draws flowers in the reference palette on one shared animation loop", () => {
    const palette = read("src/components/pixel-garden/palette.ts");
    const engine = read("src/components/pixel-garden/engine.ts");

    for (const color of ["#00ef65", "#ff3c5e", "#ff8a3c", "#08160b", "#3dff92"]) expect(palette).toContain(color);
    expect(engine.match(/requestAnimationFrame\(/g)).toHaveLength(1);
    expect(engine).toContain("Math.min(");
    expect(engine).toContain("prefers-reduced-motion");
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
