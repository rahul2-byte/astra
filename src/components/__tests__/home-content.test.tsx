import { render, screen, within } from "@testing-library/react";
import Home, { metadata } from "@/app/page";

describe("home profile", () => {
  it("shows the role, experience, independent project links, résumé, and contact", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: /practical ml systems/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /machine learning engineer at intangles/i })).toBeInTheDocument();
    expect(screen.getByText(/reported professional outcomes/i)).toBeInTheDocument();
    const projectIndex = screen.getByRole("list", { name: /selected projects/i });
    expect(within(projectIndex).getByText("FIN-AI")).toBeInTheDocument();
    expect(within(projectIndex).getByText("LoRA Reproduction Study")).toBeInTheDocument();
    expect(within(projectIndex).getByText("Movie Recommendation System")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /résumé pdf/i })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: /rahulchand4299@gmail.com/i })).toHaveAttribute("href", "mailto:rahulchand4299@gmail.com");
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("target", "_blank");
  });

  it("keeps concise page metadata", () => {
    expect(metadata.title).toMatch(/Rahul Singh/);
    expect(metadata.description).toMatch(/production experience/i);
  });
});
