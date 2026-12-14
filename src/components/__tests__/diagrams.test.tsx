import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import ProjectDetailPage from "@/app/projects/[slug]/page";
import { FlowDiagram } from "@/components/flow-diagram";
import { diagrams } from "@/content/diagrams";
import { experience } from "@/content/experience";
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

  it("joins every consecutive pair of stages with an arrow connector, with fork edges for parallel nodes", async () => {
    for (const { slug } of projects) {
      await renderStudy(slug);
      for (const flow of diagrams[slug].flows) {
        const chart = screen.getByRole("list", { name: flow.title });
        const connectors = chart.querySelectorAll("[data-flow-connector]");
        expect(connectors).toHaveLength(flow.stages.length - 1);
        const edges = flow.stages.slice(0, -1).reduce((sum, stage, i) => {
          const [a, b] = [stage.nodes.length, flow.stages[i + 1].nodes.length];
          return sum + (a === 1 && b === 1 ? 1 : Math.max(a, b));
        }, 0);
        expect(chart.querySelectorAll("[data-flow-edge]")).toHaveLength(edges);
        // Every stage but the first has an incoming connector from the stage before it.
        flow.stages.forEach((stage, i) => {
          const li = chart.querySelectorAll(":scope > li")[i];
          expect(li.querySelector("[data-flow-connector]") !== null).toBe(i < flow.stages.length - 1);
          const labels = [...li.querySelectorAll("button")].map((b) => b.textContent);
          expect(labels).toEqual(stage.nodes.map((n) => n.label));
        });
      }
      cleanup();
    }
  });

  it("forks fin-ai's outcome and LoRA's parallel methods", async () => {
    await renderStudy("lora-reproduction");
    const chart = screen.getByRole("list", { name: diagrams["lora-reproduction"].flows[0].title });
    expect(chart.querySelector('[data-kind="fork"]')?.querySelectorAll("[data-flow-edge]")).toHaveLength(3);
    expect(chart.querySelector('[data-kind="merge"]')?.querySelectorAll("[data-flow-edge]")).toHaveLength(3);
    cleanup();
    await renderStudy("fin-ai");
    const fin = screen.getByRole("list", { name: diagrams["fin-ai"].flows[0].title });
    expect(fin.querySelector('[data-kind="fork"]')?.querySelectorAll("[data-flow-edge]")).toHaveLength(2);
  });

  it("renders the Work pipelines with an arrow between every node and a description on select", () => {
    for (const workstream of experience.workstreams) {
      render(<FlowDiagram title={workstream.title} nodes={workstream.flow} />);
      const chart = screen.getByRole("list", { name: `${workstream.title} pipeline` });
      expect(chart.querySelectorAll("[data-flow-connector]")).toHaveLength(workstream.flow.length - 1);
      expect(chart.querySelectorAll("[data-flow-edge]")).toHaveLength(workstream.flow.length - 1);
      const last = workstream.flow[workstream.flow.length - 1];
      fireEvent.click(within(chart).getByRole("button", { name: last.label }));
      expect(screen.getByText(last.detail, { exact: false })).toBeInTheDocument();
      cleanup();
    }
  });

  it("switches chart tabs and supports arrow-key navigation", async () => {
    await renderStudy("lora-reproduction");
    const tablist = screen.getByRole("tablist", { name: /lora reproduction results/i });
    const accuracy = within(tablist).getByRole("tab", { name: "Accuracy" });

    expect(accuracy).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByText("0.6928 ± 0.0086")).toBeInTheDocument();
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(within(tablist).getByRole("tab", { name: "Parameters" })).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByText("887,042")).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: "The 27 runs" }));
    fireEvent.click(screen.getByRole("button", { name: /ablations/i }));
    expect(screen.getByText(/ablations over rank, scaling, and where the adapters are placed/i)).toBeInTheDocument();
  });

  it("renders the fin-ai outcome grid and latency bars inside the evidence tabs", async () => {
    await renderStudy("fin-ai");
    const tablist = screen.getByRole("tablist", { name: /fin-ai results/i });

    expect(within(tablist).getByRole("tab", { name: "Outcomes" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("img", { name: /143 of 150: terminal success/i })).toBeInTheDocument();
    fireEvent.click(within(tablist).getByRole("tab", { name: "Latency" }));
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByText("110.3 s")).toBeInTheDocument();
    expect(within(panel).getByText("45.7 s")).toBeInTheDocument();
  });
});
