import { fireEvent, render, screen, cleanup, within } from "@testing-library/react";
import { afterEach } from "vitest";
import ProjectsPage from "@/app/projects/page";
import ProjectDetailPage from "@/app/projects/[slug]/page";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { barPreview } from "@/content/previews";
import { projects } from "@/content/projects";

afterEach(cleanup);

async function renderStudy(slug: string) {
  return render(await ProjectDetailPage({ params: Promise.resolve({ slug }) }));
}

describe("case study pages", () => {
  it("renders all five sections with a table of contents on every case study", async () => {
    for (const { slug } of projects) {
      const { unmount } = await renderStudy(slug);
      for (const label of ["Why", "What", "How it fits", "Evidence", "Limits"]) {
        expect(screen.getByRole("heading", { name: new RegExp(label, "i") })).toBeInTheDocument();
      }
      const toc = screen.getByRole("navigation", { name: /table of contents/i });
      expect(within(toc).getAllByRole("link")).toHaveLength(5);
      unmount();
    }
  });

  it("explains what was built in prose, not only as a list", async () => {
    for (const project of projects) {
      const { unmount } = await renderStudy(project.slug);
      for (const paragraph of project.approach) expect(screen.getByText(paragraph)).toBeInTheDocument();
      unmount();
    }
  });

  it("links each case study to its repository, evidence page, and live demo", async () => {
    for (const project of projects) {
      const { unmount } = await renderStudy(project.slug);
      expect(screen.getByRole("link", { name: /view code/i })).toHaveAttribute("href", project.repository);
      expect(screen.getByRole("link", { name: new RegExp(project.evidenceLabel, "i") })).toHaveAttribute("href", project.evidenceLink);
      if (project.liveDemo) {
        expect(screen.getByRole("link", { name: /try live demo/i })).toHaveAttribute("href", project.liveDemo);
      }
      unmount();
    }
  });

  it("shows the real fin-ai numbers and none of the invented ones", async () => {
    await renderStudy("fin-ai");
    const main = screen.getByRole("main");

    expect(main.textContent).toContain("110.3 s");
    expect(main.textContent).not.toContain("110.8");
    expect(screen.getByRole("cell", { name: "110.3 s" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "143 / 150 (95.3%)" })).toBeInTheDocument();
    expect(screen.getAllByText(/150-case live\/replay evaluation/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/not a terminal success/i).length).toBeGreaterThan(0);
    expect(main.textContent).not.toContain("38/41");
    expect(main.textContent).not.toContain("10-Q");
  });

  it("shows the real LoRA numbers and drops the invented table row", async () => {
    await renderStudy("lora-reproduction");
    const main = screen.getByRole("main");

    expect(main.textContent).toContain("0.83–0.92 GiB");
    expect(main.textContent).toContain("0.83");
    expect(main.textContent).not.toContain("592,130");
    expect(screen.getByRole("cell", { name: /0\.6928 ± 0\.0086/ })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: /0\.9281 ± 0\.0046/ })).toBeInTheDocument();
    expect(screen.getAllByText(/99\.29% fewer trainable values/i).length).toBeGreaterThan(0);
  });

  it("shows the exact RecSys metrics, with a preview taken from the same table", async () => {
    await renderStudy("movie-recommendation-system");
    const main = screen.getByRole("main");

    expect(main.textContent).toContain("0.213656");
    expect(main.textContent).not.toContain("0.4037");
    expect(screen.getByRole("cell", { name: "0.281976" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "0.195100" })).toBeInTheDocument();
    const preview = within(screen.getByRole("list", { name: "NDCG@10" }));
    for (const score of ["0.179", "0.277", "0.282"]) expect(preview.getByText(score)).toBeInTheDocument();
    expect(main.textContent).not.toMatch(/placeholder|illustrative/i);
    expect(main.textContent).not.toContain("Children of Men");
    expect(screen.getByRole("link", { name: /try live demo/i })).toHaveAttribute(
      "href",
      "https://movie-recommendation-system-phi-eight.vercel.app/",
    );
  });

  it("scrolls evidence tables with the arrow keys and labels each hint", () => {
    const { getByRole } = render(
      <EvidenceTableScroll title="Test project" hintId="table-hint">
        <p id="table-hint">Scroll to see all columns.</p>
        <table><tbody><tr><td>Evidence</td></tr></tbody></table>
      </EvidenceTableScroll>,
    );
    const region = getByRole("region", { name: /test project evidence table/i });

    expect(region).toHaveAttribute("aria-describedby", "table-hint");
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(region.scrollLeft).toBe(48);
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(region.scrollLeft).toBe(0);
  });
});

describe("project previews", () => {
  it("draws bars to scale from the evidence table", () => {
    const [full, lora] = barPreview(projects.find(({ slug }) => slug === "lora-reproduction")!)!.bars;
    expect([full.value, lora.value]).toEqual([124647170, 887042]);
    const recsys = barPreview(projects.find(({ slug }) => slug === "movie-recommendation-system")!)!;
    expect(recsys.bars.map(({ value }) => value)).toEqual([0.179199, 0.276502, 0.281976]);
    expect(barPreview(projects.find(({ slug }) => slug === "fin-ai")!)).toBeNull();
  });
});

describe("projects index", () => {
  it("lists the three case studies and no smaller-experiments table", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("Three case studies, each with its evaluation and its limits.")).toBeInTheDocument();
    expect(screen.queryByText(/smaller experiments/i)).not.toBeInTheDocument();
    const list = screen.getByRole("list", { name: /all projects/i });
    expect(list.querySelectorAll(":scope > li")).toHaveLength(projects.length);
    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.title })).toHaveAttribute("href", `/projects/${project.slug}`);
      expect(screen.getByRole("link", { name: `Read ${project.title} case study` })).toHaveAttribute("href", `/projects/${project.slug}`);
      expect(screen.getByRole("link", { name: `View ${project.title} repository on GitHub` })).toHaveAttribute("href", project.repository);
    }
  });

  it("filters the cards with the group chips", () => {
    render(<ProjectsPage />);
    const list = screen.getByRole("list", { name: /all projects/i });

    fireEvent.click(screen.getByRole("button", { name: "Fine-tuning" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(1);
    expect(within(list).getByRole("heading", { name: /LoRA Reproduction/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Recommenders" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(1);
    expect(within(list).getByText("Live demo")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "LLM agents" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(1);
    expect(within(list).getByRole("heading", { name: "FIN-AI" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(projects.length);
  });
});
