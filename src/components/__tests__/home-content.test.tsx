import { render, screen, within } from "@testing-library/react";
import Home, { metadata } from "@/app/page";

describe("home page", () => {
  it("shows the profile, current employment, independent projects, résumé, and contacts", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: /hi, i’m rahul/i })).toBeInTheDocument();
    expect(screen.getByText(/machine learning engineer at intangles/i)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /experience/i })).toHaveAttribute("id", "experience");
    expect(screen.getByText(/fuel-event detection using dbscan and loess/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download résumé/i })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: /emailrahulchand4299@gmail.com/i })).toHaveAttribute("href", "mailto:rahulchand4299@gmail.com");
    expect(screen.getByRole("link", { name: /phone\+91 9027537314/i })).toHaveAttribute("href", "tel:+919027537314");
    const projects = screen.getByRole("region", { name: /independent projects/i });
    expect(within(projects).getByRole("link", { name: /fin-ai/i })).toHaveAttribute("href", "/projects#fin-ai");
    expect(within(projects).getByRole("link", { name: /lora reproduction/i })).toHaveAttribute("href", "/projects#lora-reproduction");
    expect(within(projects).getByRole("link", { name: /movie recommendation system/i })).toHaveAttribute("href", "/projects#movie-recommendation-system");
  });

  it("exports focused homepage metadata", () => {
    expect(metadata.title).toBe("Rahul Singh | Machine Learning Engineer at Intangles");
    expect(metadata.description).toMatch(/vehicle telemetry/i);
  });
});
