import { fireEvent, render, screen, cleanup, within } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import ProjectsPage from "@/app/projects/page";
import ProjectDetailPage from "@/app/projects/[slug]/page";
import { EvidenceTableScroll } from "@/components/evidence-table-scroll";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { demos } from "@/components/play";
import { attacks } from "@/components/play/rules";
import { showcase } from "@/content/showcase";

afterEach(cleanup);

async function renderStudy(slug: string) {
  return render(await ProjectDetailPage({ params: Promise.resolve({ slug }) }));
}

describe("case study pages", () => {
  it("tells every project in the same five numbered sections, with something to play with", async () => {
    for (const { slug } of projects) {
      const { unmount } = await renderStudy(slug);
      const headings = screen.getAllByRole("heading", { level: 2 }).map((el) => el.textContent);
      expect(headings).toEqual(["01/The story", "02/Try it", "03/How it works", "04/Results", "05/Receipts"]);
      for (const part of ["story", "play", "map", "results", "receipts"]) expect(document.getElementById(`${slug}-${part}`)).toHaveRole("region");
      expect(screen.getByRole("heading", { name: demos[slug].title })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Try it ↓" })).toHaveAttribute("href", `#${slug}-play`);
      unmount();
    }
  });

  it("points every step, table and receipt at a file, linked at one fixed commit when the repository is public", async () => {
    for (const { slug, repository } of projects) {
      const { unmount } = await renderStudy(slug);
      const study = caseStudies[slug];
      expect(study.commit).toMatch(/^[0-9a-f]{40}$/);
      const terminals = study.shots.filter(({ kind }) => kind === "terminal");
      const extras = [study.excerpt, study.run, demos[slug].source].filter(Boolean);
      const expected = [...extras, ...study.steps, ...study.tables, ...study.receipts, ...terminals].length;
      expect(screen.getAllByText("Source:")).toHaveLength(expected);
      const sources = screen.queryAllByRole("link", { name: /^Source:/, hidden: true });
      expect(sources).toHaveLength(repository ? expected : 0);
      for (const link of sources) expect(link.getAttribute("href")).toMatch(new RegExp(`^${repository}/blob/${study.commit}/[\\w./-]+(#L\\d+-L\\d+)?$`));
      for (const { claim } of study.receipts) expect(screen.getByText(claim)).toBeInTheDocument();
      unmount();
    }
  });

  it("never links to a private repository", async () => {
    const { container } = await renderStudy("undercurrent");
    expect(screen.queryByRole("link", { name: /view code/i })).not.toBeInTheDocument();
    expect(container.querySelector('a[href*="rahul2-byte/undercurrent"]')).toBeNull();
    expect(screen.getByText(/The repository is private for now/)).toBeInTheDocument();
  });

  it("copies the run commands, or says so when the browser refuses", async () => {
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("denied"));
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    await renderStudy("tripline");
    fireEvent.click(screen.getByRole("button", { name: "Copy commands" }));
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(caseStudies.tripline.run!.commands);
    fireEvent.click(screen.getByRole("button", { name: "Copied" }));
    expect(await screen.findByRole("button", { name: "Select and copy by hand" })).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it("explains what was built in prose, not only as a list", async () => {
    for (const project of projects) {
      const { unmount } = await renderStudy(project.slug);
      for (const paragraph of project.approach) expect(screen.getByText(paragraph)).toBeInTheDocument();
      unmount();
    }
  });

  it("links each public project to its repository, demo page and live demo", async () => {
    for (const project of projects) {
      const { unmount } = await renderStudy(project.slug);
      if (project.repository) expect(screen.getByRole("link", { name: /view code/i })).toHaveAttribute("href", project.repository);
      if (project.showcaseLink) expect(screen.getByRole("link", { name: project.showcaseLink.label })).toHaveAttribute("href", project.showcaseLink.href);
      if (project.liveDemo) {
        expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute("href", project.liveDemo);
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
    expect(screen.getAllByText(/150-case evaluation/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/median time per request/i).length).toBeGreaterThan(0);
    expect(main.textContent).not.toContain("38/41");
    expect(main.textContent).not.toContain("10-Q");
  });

  it("shows the real LoRA numbers and drops the invented table row", async () => {
    await renderStudy("lora-reproduction");
    const main = screen.getByRole("main");

    expect(screen.getByRole("cell", { name: "0.83 GiB" })).toBeInTheDocument();
    // docs/results.md: 294,912 adapter values plus 592,130 for the classifier.
    expect(294_912 + 592_130).toBe(887_042);
    expect(main.textContent).toContain("592,130");
    expect(screen.getAllByRole("cell", { name: "0.6928 ± 0.0086" })).toHaveLength(2);
    expect(screen.getAllByRole("cell", { name: "0.9281 ± 0.0046" })).toHaveLength(2);
    expect(screen.getAllByText(/99\.29% fewer to train/i).length).toBeGreaterThan(0);
  });

  it("shows the exact RecSys metrics", async () => {
    await renderStudy("movie-recommendation-system");
    const main = screen.getByRole("main");

    expect(main.textContent).toContain("0.213656");
    expect(main.textContent).not.toContain("0.4037");
    expect(screen.getByRole("cell", { name: "0.281976" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "0.195100" })).toBeInTheDocument();
    expect(main.textContent).not.toMatch(/placeholder|illustrative/i);
    expect(main.textContent).not.toContain("Children of Men");
    expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute(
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

describe("project showcase", () => {
  const row = (slug: string, measure: string) => projects.find((p) => p.slug === slug)!.evidence!.rows.find(([name]) => name === measure)!;
  const number = (text: string) => Number(text.replace(/,/g, ""));

  it("states only figures that follow from the evidence tables", () => {
    const [, lora, full] = row("lora-reproduction", "Trainable parameters").map(number);
    expect(Math.round((lora / full) * 1000)).toBe(7); // green squares out of 1,000, "0.7% of it"
    expect(Math.round(full / 1000 / 1000)).toBe(125); // thousand parameters per square
    expect(showcase["lora-reproduction"].stats[0].value).toBe(`${((1 - lora / full) * 100).toFixed(2)}%`);

    const [, popularity, , lightgbm] = row("movie-recommendation-system", "NDCG@10").map(number);
    expect(showcase["movie-recommendation-system"].stats[0].value).toBe(`+${Math.round((lightgbm / popularity - 1) * 100)}%`);

    expect(row("fin-ai", "Runs that finished")[1]).toContain("143 / 150");
    const caught = row("tripline", "Malicious updates caught").slice(1).map((cell) => Number(cell.split(" / ")[0]));
    const alarms = row("tripline", "False alarms on real upgrades").slice(1).map((cell) => Number(cell.split(" / ")[0]));
    expect(showcase.tripline.result).toBe(
      `It caught ${caught[0]} of 11 malicious updates with ${alarms[0]} false alarm in 19 real upgrades. The closest existing tool caught ${caught[1]}, with ${alarms[1]} false alarms.`,
    );
    // The playable version has to add up to the same table.
    expect((["tripline", "behave", "pin"] as const).map((guard) => attacks.filter((attack) => attack.caught[guard]).length)).toEqual(caught);
    expect(attacks).toHaveLength(11);

    const [, calls] = row("undercurrent", "Calls judged");
    const [, right, luck] = row("undercurrent", "Came true");
    expect(showcase.undercurrent.result).toBe(`In a five-day replay, 229 of ${calls} calls came true. Random markets managed ${luck}.`);
    expect(((229 / Number(calls)) * 100).toFixed(1)).toBe(parseFloat(right).toFixed(1));

    const questions = caseStudies["document-qa-chatbot"].tables[0].rows;
    const refused = questions.filter(([, outcome]) => outcome === "Refused").length;
    expect([questions.length - refused, refused].map(String)).toEqual(projects.find(({ slug }) => slug === "document-qa-chatbot")!.evidence!.rows.map((cells) => cells[2]));

    expect(row("fin-ai", "Median time")[1]).toBe(showcase["fin-ai"].stats[2].value);
  });
});

describe("projects index", () => {
  it("shows every project as a game card, with the story on the back", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Personal projects" })).toBeInTheDocument();
    const list = screen.getByRole("list", { name: /all projects/i });
    expect(list.querySelectorAll(":scope > li")).toHaveLength(projects.length);
    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.title })).toHaveAttribute("href", `/projects/${project.slug}`);
      expect(screen.getByRole("link", { name: `Open ${project.title}` })).toHaveAttribute("href", `/projects/${project.slug}`);
      const code = screen.queryByRole("link", { name: `View ${project.title} repository on GitHub` });
      if (project.repository) expect(code).toHaveAttribute("href", project.repository);
      else expect(code).toBeNull();
      expect(screen.getByText(showcase[project.slug].problem)).toBeInTheDocument();
      expect(screen.getByText(showcase[project.slug].tagline)).toBeInTheDocument();
      expect(within(screen.getByRole("list", { name: `${project.title} in numbers` })).getAllByRole("listitem")).toHaveLength(3);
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
    expect(within(list).getByRole("link", { name: /live demo/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Document search" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(1);
    expect(within(list).getByRole("heading", { name: "Document Q&A Chatbot" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "AI agents" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(2);
    expect(within(list).getByRole("heading", { name: "Tripline" })).toBeInTheDocument();
    expect(within(list).getByRole("heading", { name: "FIN-AI" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(list.querySelectorAll(":scope > li")).toHaveLength(projects.length);
  });
});
