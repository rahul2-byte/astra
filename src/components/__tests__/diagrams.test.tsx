import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import ProjectDetailPage from "@/app/projects/[slug]/page";
import { diagrams } from "@/content/diagrams";
import { projects } from "@/content/projects";

afterEach(cleanup);

async function renderStudy(slug: string) {
  render(await ProjectDetailPage({ params: Promise.resolve({ slug }) }));
}

describe("project diagrams", () => {
  it("covers every project with flows, a chart, and decisions", () => {
    for (const { slug } of projects) {
      expect(diagrams[slug].flows.length).toBeGreaterThan(0);
      expect(diagrams[slug].tabs.length).toBeGreaterThan(0);
      expect(diagrams[slug].decisions.length).toBeGreaterThan(0);
    }
  });

  it("keeps the numbers consistent with the published evidence", () => {
    const runs = diagrams["lora-reproduction"].tabs.find(({ id }) => id === "runs");
    expect(runs?.kind === "segments" && runs.segments.reduce((sum, { value }) => sum + value, 0)).toBe(27);
    const outcomes = diagrams["fin-ai"].tabs.find(({ id }) => id === "outcomes");
    expect(outcomes?.kind === "units" && [outcomes.filled, outcomes.total]).toEqual([143, 150]);
    for (const tab of diagrams["movie-recommendation-system"].tabs) {
      if (tab.kind !== "bars") continue;
      for (const bar of tab.groups.flatMap(({ bars }) => bars)) expect(bar.value).toBeLessThanOrEqual(tab.max);
    }
  });

  it("shows a step's detail when it is selected in a flowchart", async () => {
    await renderStudy("movie-recommendation-system");
    const flow = within(screen.getByText("From five films to a ranked list").closest("figure") as HTMLElement);

    expect(flow.getByText(/picks up to five films/i)).toBeInTheDocument();
    fireEvent.click(flow.getByRole("button", { name: "LightGBM rerank" }));
    expect(flow.getByRole("button", { name: "LightGBM rerank" })).toHaveAttribute("aria-pressed", "true");
    expect(flow.getByText(/instead of scoring the full catalog/i)).toBeInTheDocument();
  });

  it("switches chart tabs and supports arrow-key navigation", async () => {
    await renderStudy("lora-reproduction");
    const tablist = screen.getByRole("tablist", { name: /lora reproduction results/i });
    const accuracy = within(tablist).getByRole("tab", { name: "Accuracy" });

    expect(accuracy).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("0.6928 ± 0.0086", { selector: ".bar-value" })).toBeInTheDocument();
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(within(tablist).getByRole("tab", { name: "Parameters" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("887,042", { selector: ".bar-value" })).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: "The 27 runs" }));
    fireEvent.click(screen.getByRole("button", { name: /ablations/i }));
    expect(screen.getByText(/ablations over rank, scaling, and where the adapters are placed/i)).toBeInTheDocument();
  });
});
