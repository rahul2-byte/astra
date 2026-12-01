import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ProjectsPage from "@/app/projects/page";

describe("unified projects page", () => {
  it("starts with a short index for three independent projects", () => {
    render(<ProjectsPage />);
    const index = screen.getByRole("navigation", { name: /project write-ups/i });
    expect(within(index).getByRole("link", { name: /FIN-AI/i })).toHaveAttribute("href", "#fin-ai");
    expect(within(index).getByRole("link", { name: /LoRA Reproduction Study/i })).toHaveAttribute("href", "#lora-reproduction-study");
    expect(within(index).getByRole("link", { name: /Movie Recommendation System/i })).toHaveAttribute("href", "#movie-recommendation-system");
    expect(screen.getByRole("heading", { name: /^FIN-AI$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /movie recommendation system/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /measure adaptation quality separately from resource savings/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /production fuel analytics/i })).not.toBeInTheDocument();
    expect(screen.getByText(/three project write-ups cover what was built/i)).toBeInTheDocument();
  });

  it("states project evaluation status and limitations without unsupported quality claims", () => {
    render(<ProjectsPage />);
    expect(screen.getByText(/does not place orders/i)).toBeInTheDocument();
    expect(screen.getByText(/not submitted as a GLUE test result/i)).toBeInTheDocument();
    expect(screen.getByText(/no online A\/B test, engagement lift, cold-start latency/i)).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader", { name: /decision/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("columnheader", { name: /measure/i }).length).toBeGreaterThan(0);
  });

  it("uses unique, valid local project anchors and omits unsupported movie metrics", () => {
    render(<ProjectsPage />);
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>("body a[href^='#']")];
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) expect(document.getElementById(decodeURIComponent(anchor.hash.slice(1)))).not.toBeNull();
    const ids = [...document.querySelectorAll("body [id]")].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    const movieContent = readFileSync(join(process.cwd(), "src/content/movie-recommendation-case-study.ts"), "utf8");
    expect(movieContent).not.toMatch(/50k\+|120ms|Precision@10 over training iterations/);
  });
});
