import { fireEvent, render, screen, within } from "@testing-library/react";
import ResumePage from "@/app/resume/page";
import { resume, resumeText } from "@/content/resume";
import { education, site } from "@/content/site";

describe("resume page", () => {
  it("shows every section, bullet and contact detail of the resume", () => {
    render(<ResumePage />);
    const main = screen.getByRole("main");
    expect(screen.getByRole("heading", { level: 1, name: "Resume" })).toBeInTheDocument();
    for (const name of ["Summary", "Skills", "Experience", "AI and machine learning projects", "Education"]) {
      expect(within(main).getByRole("region", { name })).toBeInTheDocument();
    }
    for (const { title, bullets } of [...resume.work, ...resume.projects]) {
      expect(within(main).getByRole("heading", { name: new RegExp(`^${title}`) })).toBeInTheDocument();
      for (const bullet of bullets) expect(main.textContent).toContain(bullet.replace(/\*\*/g, ""));
    }
    expect(main.textContent).not.toContain("**");
    expect(main.textContent).toContain(education.school);
    expect(screen.getByRole("link", { name: site.email })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(screen.getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", site.resume);
  });

  it("copies the resume as plain text", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { clipboard: { writeText } }));
    render(<ResumePage />);
    fireEvent.click(screen.getByRole("button", { name: "Copy as text" }));
    expect(await screen.findByText("Resume copied as plain text")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(resumeText());
    expect(resumeText()).toMatch(/PROFESSIONAL EXPERIENCE[\s\S]*97% of approximately 10,500[\s\S]*EDUCATION/);
    expect(resumeText()).not.toContain("**");
    vi.unstubAllGlobals();
  });
});
