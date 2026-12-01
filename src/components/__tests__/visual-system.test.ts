import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (file: string) => readFileSync(join(process.cwd(), file), "utf8");

describe("portfolio redesign foundations", () => {
  it("uses the approved blue-white palette, typography, and accessible motion", () => {
    const css = read("src/app/globals.css");
    expect(css).toContain("--primary: #3157c8");
    expect(css).toContain("--primary-hover: #2446ad");
    expect(css).toContain("--primary-soft: #edf2ff");
    expect(css).toContain("--background: #fbfcff");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain(".skip-link");
    expect(read("src/app/layout.tsx")).toContain("Inter");
    expect(read("src/app/layout.tsx")).toContain("Space_Grotesk");
  });

  it("keeps only the canonical pages in the sitemap and redirects legacy routes", () => {
    expect(read("src/app/sitemap.ts")).not.toContain("/experience");
    expect(read("src/app/sitemap.ts")).toContain("/projects");
    const config = read("next.config.ts");
    expect(config).toContain('source: "/experience"');
    expect(config).toContain('destination: "/resume.pdf"');
    expect(config).toContain('source: "/contact"');
  });

  it("keeps the résumé and keyboard-scrollable evidence tables", () => {
    expect(read("public/resume.pdf").slice(0, 4)).toBe("%PDF");
    expect(read("src/components/project-article/article-table.tsx")).toContain('tabIndex={0}');
    expect(read("src/components/project-article/article-table.tsx")).toContain("overflow-x-auto");
    expect(read("src/app/page.tsx")).toContain('id="main-content"');
  });
});
