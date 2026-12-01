import { render, screen } from "@testing-library/react";
import ProjectsPage from "@/app/projects/page";

describe("projects evidence and navigation", () => {
  it("links each project to its source and documents evaluation limits", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("link", { name: /project documentation/i })).toHaveAttribute("href", expect.stringContaining("financial-analyst-system"));
    expect(screen.getByRole("link", { name: /full results and methodology/i })).toHaveAttribute("href", expect.stringContaining("lora-reproduction"));
    expect(screen.getByRole("link", { name: /evaluation methodology/i })).toHaveAttribute("href", expect.stringContaining("movie-recommendation-system"));
    expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute("target", "_blank");
    expect(screen.getAllByRole("region", { name: /evaluation table/i })).toHaveLength(2);
    expect(screen.getByText(/lambda cold starts/i)).toBeInTheDocument();
  });
});
