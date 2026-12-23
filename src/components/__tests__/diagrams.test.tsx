import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import ProjectDetailPage from "@/app/projects/[slug]/page";
import { WorkSection } from "@/components/home/work-section";
import { caseStudies } from "@/content/case-studies";
import { diagrams } from "@/content/diagrams";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

afterEach(cleanup);

async function renderStudy(slug: string) {
  render(await ProjectDetailPage({ params: Promise.resolve({ slug }) }));
}

/** The chart's panel; the map has panels of its own. */
const resultsPanel = () => document.getElementById(within(screen.getByRole("tablist", { name: /results$/ })).getByRole("tab", { selected: true }).getAttribute("aria-controls")!)!;

describe("project diagrams", () => {
  it("covers every project with steps, a chart, and decisions", () => {
    for (const { slug } of projects) {
      expect(caseStudies[slug].steps.length).toBeGreaterThan(3);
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

  it("walks the map one stop at a time, by click, button and arrow key", async () => {
    await renderStudy("movie-recommendation-system");
    const steps = caseStudies["movie-recommendation-system"].steps;
    const map = screen.getByRole("tablist", { name: /How Movie Recommendation System works/ });
    const stops = within(map).getAllByRole("tab");
    expect(stops.map((stop) => stop.getAttribute("aria-selected"))).toEqual(steps.map((_, i) => String(i === 0)));
    const shown = () => stops.findIndex((stop) => stop.getAttribute("aria-selected") === "true");
    const panel = () => document.getElementById(stops[shown()].getAttribute("aria-controls")!)!;

    fireEvent.click(stops[3]);
    expect(panel()).toHaveAttribute("data-on");
    expect(within(panel()).getByText(steps[3].text)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next →" }));
    expect(shown()).toBe(4);
    expect(screen.getByRole("button", { name: "Start again" })).toBeInTheDocument();
    fireEvent.keyDown(map, { key: "ArrowLeft" });
    expect(shown()).toBe(3);
    expect(stops[3]).toHaveFocus();
    fireEvent.keyDown(map, { key: "Home" });
    expect(shown()).toBe(0);
    expect(screen.getByRole("button", { name: "← Back" })).toBeDisabled();
  });

  it("draws the Work pipelines as maps too, with every stage's detail", () => {
    render(<WorkSection />);
    for (const workstream of experience.workstreams) {
      const map = screen.getByRole("tablist", { name: `${workstream.title} pipeline`, hidden: true });
      expect(within(map).getAllByRole("tab", { hidden: true }).map((stop) => stop.textContent)).toEqual(workstream.flow.map(({ label }, i) => `${i + 1}${label}`));
      for (const { detail } of workstream.flow) expect(screen.getAllByText(detail).length).toBeGreaterThan(0);
    }
  });

  it("switches chart tabs and supports arrow-key navigation", async () => {
    await renderStudy("lora-reproduction");
    const tablist = screen.getByRole("tablist", { name: /lora reproduction results/i });
    const accuracy = within(tablist).getByRole("tab", { name: "Accuracy" });

    expect(accuracy).toHaveAttribute("aria-selected", "true");
    expect(within(resultsPanel()).getByText("0.6928 ± 0.0086")).toBeInTheDocument();
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(within(tablist).getByRole("tab", { name: "Parameters" })).toHaveAttribute("aria-selected", "true");
    expect(within(resultsPanel()).getByText("887,042")).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: "The 27 runs" }));
    fireEvent.click(screen.getByRole("button", { name: /ablations/i }));
    expect(screen.getByText(/ablations over rank, scaling, and where the adapters are placed/i)).toBeInTheDocument();
  });

  it("renders the fin-ai outcome grid and latency bars inside the evidence tabs", async () => {
    await renderStudy("fin-ai");
    const tablist = screen.getByRole("tablist", { name: /fin-ai results/i });

    expect(within(tablist).getByRole("tab", { name: "Outcomes" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("img", { name: /143 of 150: finished/i })).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: "Latency" }));
    const panel = resultsPanel();
    expect(within(panel).getByText("110.3 s")).toBeInTheDocument();
    expect(within(panel).getByText("45.7 s")).toBeInTheDocument();
  });
});
