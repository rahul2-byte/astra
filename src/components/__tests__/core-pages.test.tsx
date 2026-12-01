import { render, screen } from "@testing-library/react";
import ProjectsPage from "@/app/projects/page";

describe("canonical portfolio pages", () => {
  it("renders three indexed project write-ups with methods, evaluation, and caveats", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("heading", { level: 1, name: /projects/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /project sections/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^fin-ai$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /lora reproduction/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /movie recommendation system/i })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: /evaluation and evidence/i })).toHaveLength(2);
    expect(screen.getAllByRole("table")).toHaveLength(2);
    expect(screen.getByText(/no complete evaluation of financial-answer accuracy/i)).toBeInTheDocument();
    expect(screen.getByText(/not official GLUE test results/i)).toBeInTheDocument();
    expect(screen.getByText(/not evidence of user satisfaction/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /source code/i })).toHaveLength(3);
  });
});
