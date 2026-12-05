import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { site } from "@/content/site";
import { technologyGroups } from "@/content/technologies";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { metadata } from "@/app/page";

describe("home page", () => {
  it("introduces Rahul and includes his Intangles experience on the homepage", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: /hi, i’m rahul/i })).toBeInTheDocument();
    expect(screen.getByText(/applied ai \/ machine learning engineer at intangles/i)).toBeInTheDocument();
    expect(screen.getByText(/4\+ years.*production vehicle-telemetry models.*internal RAG recommender/i)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByText("150,000")).toBeInTheDocument();
    expect(screen.getByText("530,000")).toBeInTheDocument();
    expect(screen.getByText(/97% of about 10,500 first requests over three months/i)).toBeInTheDocument();
    expect(screen.getByText(/cut monthly theft alerts from 7,500 to 6,375 \(15%\)/i)).toBeInTheDocument();
    expect(screen.getByText(/within ±5% per eligible event/i)).toBeInTheDocument();
    expect(screen.queryByText(/Monitored Fuel Analytics and Spec Tag production releases/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Debugged production releases using OpenTelemetry traces/i)).not.toBeInTheDocument();
    const workstreams = screen.getByRole("article", { name: "Machine Learning Engineer at Intangles" }).querySelectorAll(".experience-workstreams > li");
    expect(workstreams).toHaveLength(3);
    expect([...workstreams].every((workstream) => workstream.querySelectorAll(".experience-points > li").length === 2)).toBe(true);
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByText("Government Polytechnic Kashipur")).toBeInTheDocument();
    expect(screen.getByText("Diploma in Computer Science and Engineering · Uttarakhand, India")).toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: /download resume/i })) {
      expect(link).toHaveAttribute("href", site.resume);
      expect(link).toHaveAttribute("download", "Rahul-Singh-Resume.pdf");
    }
    expect(screen.getAllByRole("link", { name: /rahulchand4299@gmail\.com/ }).some((link) => link.getAttribute("href") === `mailto:${site.email}`)).toBe(true);
    expect(screen.getAllByRole("link", { name: /phone/i }).some((link) => link.getAttribute("href") === site.phoneHref)).toBe(true);
    expect(screen.queryAllByRole("img").every((img) => img.closest("#resume"))).toBe(true);
    expect(document.querySelector(".technology-item")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Skills & tools" })).toBeInTheDocument();
    expect(screen.getByRole("main").textContent).toMatch(/LangGraph|pgvector|DBSCAN|LOESS|OBD telemetry|sub-threshold|OBD\/CAN|LSTM/i);
    for (const group of technologyGroups) {
      expect(screen.getByRole("heading", { name: group.title, level: 3 })).toBeInTheDocument();
      expect(screen.getByText(group.items.map(({ name }) => name).join(" · "))).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { name: /independent projects/i })).toBeInTheDocument();
    expect(screen.getByRole("main").textContent).toMatch(/Education[\s\S]*Experience[\s\S]*Independent projects[\s\S]*Skills & tools[\s\S]*Resume[\s\S]*Contact/);
    for (const project of projects) {
      expect(screen.getByRole("heading", { name: project.title, level: 3 })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: `Read ${project.title} case study` })).toHaveAttribute("href", `/projects/${project.slug}`);
    }
    expect(screen.getByRole("link", { name: /browse all projects/i })).toHaveAttribute("href", "/projects");
    const socials = within(screen.getByRole("navigation", { name: "Social links" }));
    expect(socials.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", site.linkedin);
    expect(socials.getByRole("link", { name: /github/i })).toHaveAttribute("href", site.github);
    for (const project of projects) {
      const repositoryLink = screen.getByRole("link", { name: `View ${project.title} repository on GitHub` });
      expect(repositoryLink).toHaveAttribute("href", project.repository);
      expect(repositoryLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(repositoryLink).toHaveAttribute("target", "_blank");
    }
    expect(screen.getByRole("heading", { name: /spec tag recommender/i })).toBeInTheDocument();
  });

  it("shows each Intangles workstream as a card with a labelled pipeline", () => {
    render(<Home />);
    const cards = document.querySelectorAll(".experience-workstreams > li.xp-card");
    expect(cards).toHaveLength(experience.workstreams.length);

    for (const { title, flow } of experience.workstreams) {
      expect(flow.length).toBeGreaterThanOrEqual(3);
      const diagram = screen.getByRole("list", { name: `${title} pipeline` });
      const nodes = diagram.querySelectorAll(":scope > li");
      expect(nodes).toHaveLength(flow.length);
      for (const [index, node] of flow.entries()) {
        expect(node.label.trim()).not.toBe("");
        expect(node.detail.trim()).not.toBe("");
        expect(nodes[index].querySelector("strong")).toHaveTextContent(node.label);
      }
    }
  });

  it("keeps every pipeline label grounded in the experience copy", () => {
    const skills = technologyGroups.flatMap(({ title, items }) => [title, ...items.map(({ name }) => name)]).join(" ");
    const copy = (experience.workstreams.map(({ points, tags }) => [...points, ...tags].join(" ")).join(" ") + " " + skills).toLowerCase();
    for (const { flow } of experience.workstreams) {
      for (const { detail } of flow) {
        // Each detail names at least one term from the source points, tags, or the skills list.
        const terms = detail.toLowerCase().split(/[^a-z0-9/±.–,]+/).filter((word) => word.length > 3);
        expect(terms.some((word) => copy.includes(word.replace(/[,.]$/, "")))).toBe(true);
      }
    }
  });

  it("offers the resume as an inline viewer with download and new-tab links", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Resume" });

    expect(within(section).getByTitle("Resume PDF viewer")).toHaveAttribute("src", expect.stringContaining(site.resume));
    expect(within(section).getByRole("link", { name: "Download resume" })).toHaveAttribute("download", "Rahul-Singh-Resume.pdf");
    expect(within(section).getByRole("link", { name: "Open in new tab" })).toHaveAttribute("href", site.resume);
    expect(within(section).getByRole("img", { name: /page 1 of rahul singh's resume/i })).toBeInTheDocument();
  });

  it("no longer renders the fuel-level signal chart", () => {
    render(<Home />);
    expect(screen.queryByText(/raw sensor/i)).not.toBeInTheDocument();
  });

  it("publishes concise, current homepage metadata", () => {
    expect(metadata.title).toBe("Rahul Singh | Applied AI / Machine Learning Engineer at Intangles");
    expect(metadata.description).toMatch(/4\+ years.*vehicle-telemetry models.*financial research agent/i);
  });
});
