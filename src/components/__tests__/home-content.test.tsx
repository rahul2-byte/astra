import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { metadata } from "@/app/page";
import { education, site } from "@/content/site";
import { technologyGroups, workAreas } from "@/content/technologies";
import { skillIcons } from "@/components/pixel/skill-icons";
import { stickerFor } from "@/content/art";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { TEST } from "@/lib/digit-net";

describe("home page content", () => {
  it("renders the hero from the site facts", () => {
    render(<Home />);

    const hero = screen.getByRole("region", { name: /hi, i’m rahul/i });
    const h1 = within(hero).getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/hi, i’m rahul/i);
    expect(h1).toHaveTextContent(/applied ai \/ ml engineer/i);
    expect(within(hero).getByText(site.intro)).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: /see projects/i })).toHaveAttribute("href", "#projects");
    expect(within(hero).getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume");
    expect(within(hero).getByText(/Intangles, Pune, India/)).toBeInTheDocument();
    for (const stat of ["4+", "150,000", "97%", "p95 < 1 s"]) {
      expect(within(hero).getByText(stat)).toBeInTheDocument();
    }
  });

  it("reads sample digits on the hero pad and can be erased", () => {
    render(<Home />);
    const hero = within(screen.getByRole("region", { name: /hi, i’m rahul/i }));
    const status = hero.getByRole("status");

    expect(hero.getByText(new RegExp(`${TEST.correct} of ${TEST.total} test digits`))).toBeInTheDocument();
    expect(hero.getAllByRole("listitem", { name: "" }).length).toBeGreaterThanOrEqual(10);
    fireEvent.click(hero.getByRole("button", { name: "Try a sample" }));
    expect(status).toHaveTextContent("That’s a 6!");
    fireEvent.click(hero.getByRole("button", { name: "Erase" }));
    expect(status).toHaveTextContent("Pad cleared.");
    expect(hero.getByText("Draw me a digit.")).toBeInTheDocument();
  });

  it("has a sticker for every project and workstream", () => {
    for (const id of [...projects.map(({ slug }) => slug), ...experience.workstreams.map(({ id }) => id)]) {
      expect(stickerFor[id], id).toBeTruthy();
    }
  });

  it("states the introduction once", () => {
    render(<Home />);
    expect(screen.getAllByText(site.intro)).toHaveLength(1);
  });

  it("renders the three Intangles workstreams in the Work section, each expandable to its pipeline", () => {
    render(<Home />);
    const work = screen.getByRole("region", { name: /work/i });

    expect(within(work).getByText(/Machine Learning Engineer · Intangles/i)).toBeInTheDocument();
    expect(within(work).getByText(experience.dates)).toBeInTheDocument();
    expect(within(work).getAllByText("Pipeline")).toHaveLength(experience.workstreams.length);

    for (const workstream of experience.workstreams) {
      expect(within(work).getByRole("heading", { name: workstream.title })).toBeInTheDocument();
      expect(within(work).getByText(workstream.metric.value)).toBeInTheDocument();
      for (const tag of workstream.tags) expect(within(work).getAllByText(tag).length).toBeGreaterThan(0);
      const diagram = within(work).getByRole("tablist", { name: `${workstream.title} pipeline` });
      const nodes = within(diagram).getAllByRole("tab");
      expect(nodes).toHaveLength(workstream.flow.length);
      for (const [index, node] of workstream.flow.entries()) {
        expect(nodes[index]).toHaveAccessibleName(node.label);
      }
    }
  });

  it("links every project row to its case study and shows its key metric", () => {
    render(<Home />);
    const projectsSection = screen.getByRole("region", { name: /projects/i });

    for (const project of projects) {
      const section = within(projectsSection);
      expect(section.getByRole("link", { name: project.title })).toHaveAttribute("href", `/projects/${project.slug}`);
      if (project.repository) expect(section.getByRole("link", { name: `View ${project.title} repository on GitHub` })).toHaveAttribute("href", project.repository);
      expect(within(projectsSection).getByRole("heading", { name: project.title })).toBeInTheDocument();
    }
    expect(within(projectsSection).getByText("143/150")).toBeInTheDocument();
    expect(within(projectsSection).getByText("99.29%")).toBeInTheDocument();
    expect(within(projectsSection).getByText(/rose 57% over a popularity baseline/)).toBeInTheDocument();
    expect(within(projectsSection).getByRole("link", { name: /live demo/i })).toHaveAttribute("href", projects.find(({ liveDemo }) => liveDemo)?.liveDemo);
    expect(within(projectsSection).getByRole("link", { name: /browse all projects/i })).toHaveAttribute("href", "/projects");
  });

  it("shows the five resume skill groups with their chips", () => {
    render(<Home />);
    const skills = screen.getByRole("region", { name: /skills/i });

    expect(technologyGroups).toHaveLength(5);
    for (const group of technologyGroups) {
      expect(within(skills).getByRole("heading", { name: group.title })).toBeInTheDocument();
      for (const item of group.items) {
        expect(within(skills).getAllByText(item.short ?? item.name).length).toBeGreaterThan(0);
      }
    }
  });

  it("says what I did with a skill and lights up the stack of a project", () => {
    render(<Home />);
    const skills = within(screen.getByRole("region", { name: /skills/i }));
    const card = skills.getByRole("status");

    expect(card).toHaveTextContent("PyTorch");
    fireEvent.click(skills.getByRole("button", { name: "LangGraph" }));
    expect(card).toHaveTextContent("Runs the vehicle-tag recommendation workflow in production.");
    expect(within(skills.getByRole("list", { name: "Where I used LangGraph" })).getByRole("link", { name: /Spec Tag/ })).toHaveAttribute("href", "/#spec-tag");

    fireEvent.click(skills.getByRole("button", { name: "FIN-AI" }));
    expect(skills.getByRole("button", { name: "FIN-AI" })).toHaveAttribute("aria-pressed", "true");
    expect(skills.getByRole("button", { name: "Tool calling" })).toHaveAttribute("data-on", "true");
    expect(skills.getByRole("button", { name: "PyTorch" })).not.toHaveAttribute("data-on");

    fireEvent.click(skills.getByRole("button", { name: "SQL" }));
    expect(within(skills.getByRole("list", { name: "Where I used SQL" })).getByRole("link", { name: /Undercurrent/ })).toHaveAttribute("href", "/projects/undercurrent");
  });

  it("has an icon for every skill, and a sentence for every skill it links to work", () => {
    for (const { name, usedIn, how } of technologyGroups.flatMap(({ items }) => items)) {
      expect(skillIcons[name], name).toHaveLength(12);
      for (const line of skillIcons[name]) expect(line, name).toHaveLength(12);
      expect(Boolean(how), name).toBe(usedIn.length > 0);
    }
  });

  it("points every work area at something that exists", () => {
    render(<Home />);
    for (const { id, href } of workAreas) {
      if (href.startsWith("/#")) expect(document.getElementById(id)).toBeInTheDocument();
      else expect(projects.map(({ slug }) => slug)).toContain(id);
    }
  });

  it("resume section gives the short version, the full page and the PDF", () => {
    render(<Home />);
    const resume = within(screen.getByRole("region", { name: /resume/i }));

    expect(resume.getByRole("link", { name: /read full resume/i })).toHaveAttribute("href", "/resume");
    const download = resume.getByRole("link", { name: /download pdf/i });
    expect(download).toHaveAttribute("href", site.resume);
    expect(download).toHaveAttribute("download");
    expect(resume.getByText(new RegExp(education.school))).toBeInTheDocument();
    expect(resume.getByRole("img", { name: /page 1 of rahul singh's resume/i })).toBeInTheDocument();
  });

  it("contact section has the mailto link, copy button, socials and phone", () => {
    render(<Home />);
    const contact = screen.getByRole("region", { name: /contact/i });

    expect(within(contact).getByRole("link", { name: site.email })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(within(contact).getByRole("button", { name: /copy email/i })).toBeInTheDocument();
    expect(within(contact).getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", site.linkedin);
    expect(within(contact).getByRole("link", { name: /github/i })).toHaveAttribute("href", site.github);
    expect(within(contact).getByRole("link", { name: site.phone })).toHaveAttribute("href", site.phoneHref);
    expect(within(contact).getByText(/measurable/i)).toBeInTheDocument();
  });

  it("orders the five numbered sections", () => {
    render(<Home />);
    const main = screen.getByRole("main");
    expect(main.textContent).toMatch(/Work[\s\S]*Personal projects[\s\S]*Skills[\s\S]*Resume[\s\S]*Contact/);
  });

  it("contains none of the design's invented text", () => {
    render(<Home />);
    const text = (document.body.textContent ?? "").toLowerCase();
    for (const banned of ["quillstack", "kaveri", "northgrid", "48h", "freelancer"]) {
      expect(text).not.toContain(banned);
    }
  });

  it("publishes concise, current homepage metadata", () => {
    expect(metadata.title).toBe("Rahul Singh | Applied AI / Machine Learning Engineer at Intangles");
    expect(metadata.description).toMatch(/4\+ years.*vehicle-telemetry models.*financial research agent/i);
  });
});
