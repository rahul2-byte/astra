import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { metadata } from "@/app/page";
import { education, site } from "@/content/site";
import { technologyGroups } from "@/content/technologies";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";

describe("home page content", () => {
  it("renders the hero from the site facts", () => {
    render(<Home />);

    const hero = screen.getByRole("region", { name: /hi, i’m rahul/i });
    const h1 = within(hero).getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/hi, i’m rahul/i);
    expect(h1).toHaveTextContent(/applied ai \/ ml engineer/i);
    expect(within(hero).getByText(site.intro)).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: /see projects/i })).toHaveAttribute("href", "#projects");
    expect(within(hero).getByRole("link", { name: "Resume" })).toHaveAttribute("href", site.resume);
    for (const stat of ["4+", "150,000", "3", "Pune, India"]) {
      expect(within(hero).getByText(stat)).toBeInTheDocument();
    }
  });

  it("keeps the About section to the facts: intro, education, location", () => {
    render(<Home />);
    const about = screen.getByRole("region", { name: /about/i });

    expect(within(about).getByText(site.intro)).toBeInTheDocument();
    expect(within(about).getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(within(about).getByText(education.school)).toBeInTheDocument();
    expect(within(about).getByText(/Diploma in Computer Science and Engineering/)).toBeInTheDocument();
    expect(within(about).getByText(/Jul 2018 – Sep 2021/)).toBeInTheDocument();
    expect(within(about).getByText(site.location)).toBeInTheDocument();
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
      const diagram = within(work).getByRole("list", { name: `${workstream.title} pipeline` });
      const nodes = diagram.querySelectorAll(":scope > li");
      expect(nodes).toHaveLength(workstream.flow.length);
      for (const [index, node] of workstream.flow.entries()) {
        expect(nodes[index].querySelector("strong")).toHaveTextContent(node.label);
      }
    }
  });

  it("links every project row to its case study and shows its key metric", () => {
    render(<Home />);
    const projectsSection = screen.getByRole("region", { name: /projects/i });

    for (const project of projects) {
      expect(within(projectsSection).getByRole("link", { name: new RegExp(project.title, "i") })).toHaveAttribute(
        "href",
        `/projects/${project.slug}`,
      );
      expect(within(projectsSection).getByRole("heading", { name: project.title })).toBeInTheDocument();
    }
    expect(within(projectsSection).getByText("143/150")).toBeInTheDocument();
    expect(within(projectsSection).getByText("99.29%")).toBeInTheDocument();
    expect(within(projectsSection).getByText("0.281976")).toBeInTheDocument();
    expect(within(projectsSection).getByText(/live demo/i)).toBeInTheDocument();
    expect(within(projectsSection).getByRole("link", { name: /browse all projects/i })).toHaveAttribute("href", "/projects");
  });

  it("shows the five resume skill groups with their chips", () => {
    render(<Home />);
    const skills = screen.getByRole("region", { name: /skills/i });

    expect(technologyGroups).toHaveLength(5);
    for (const group of technologyGroups) {
      expect(within(skills).getByRole("heading", { name: group.title })).toBeInTheDocument();
      for (const item of group.items) {
        expect(within(skills).getAllByText(item.name).length).toBeGreaterThan(0);
      }
    }
  });

  it("resume section links the PDF with download and keeps the inline preview", () => {
    render(<Home />);
    const resume = screen.getByRole("region", { name: /resume/i });

    const download = within(resume).getByRole("link", { name: /download pdf/i });
    expect(download).toHaveAttribute("href", site.resume);
    expect(download).toHaveAttribute("download");
    const view = within(resume).getByRole("link", { name: /view online/i });
    expect(view).toHaveAttribute("href", site.resume);
    expect(view).toHaveAttribute("target", "_blank");
    expect(within(resume).getByText("Preview")).toBeInTheDocument();
    expect(within(resume).getByTitle("Resume PDF viewer")).toHaveAttribute("src", expect.stringContaining(site.resume));
    expect(within(resume).getByRole("img", { name: /page 1 of rahul singh's resume/i })).toBeInTheDocument();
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

  it("orders the six numbered sections", () => {
    render(<Home />);
    const main = screen.getByRole("main");
    expect(main.textContent).toMatch(/About[\s\S]*Work[\s\S]*Projects[\s\S]*Skills[\s\S]*Resume[\s\S]*Contact/);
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
