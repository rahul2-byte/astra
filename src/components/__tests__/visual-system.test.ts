import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceRoot = join(process.cwd(), "src");
const readSource = (path: string) => readFileSync(join(sourceRoot, path), "utf8");

describe("portfolio visual foundation", () => {
  it("uses the blue-white visual tokens, requested type, reduced motion, and accessible regions", () => {
    const globals = readSource("app/globals.css");
    const layout = readSource("app/layout.tsx");
    const home = readSource("components/home-page.tsx");
    const projects = readSource("app/projects/page.tsx");
    expect(globals).toContain("--paper: #fbfcff");
    expect(globals).toContain("--accent: #3157c8");
    expect(globals).toContain("--accent-strong: #2446ad");
    expect(globals).toContain("--accent-soft: #edf2ff");
    expect(globals).toContain("prefers-reduced-motion: reduce");
    expect(globals).toContain(":focus-visible");
    expect(layout).toContain("Space_Grotesk");
    expect(layout).toContain("Inter");
    expect(layout).toContain("Skip to content");
    expect(home).toContain('id="experience"');
    expect(home).toContain("Independent projects");
    expect(projects).toContain('aria-label="Project sections"');
    expect(projects).toContain('role="region"');
    expect(globals).toContain("overflow-x: auto");
    expect(existsSync(join(process.cwd(), "public/resume.pdf"))).toBe(true);
  });

  it("keeps only canonical pages in the sitemap and redirects legacy routes", () => {
    const sitemap = readSource("app/sitemap.ts");
    const config = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
    expect(sitemap).toContain('["", "/projects"]');
    expect(config).toContain('destination: "/#contact"');
    expect(config).toContain('destination: "/resume.pdf"');
    expect(config).toContain('destination: "/projects#fin-ai"');
  });
});
