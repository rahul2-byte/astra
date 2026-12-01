import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import Home from "@/app/page";
import ProjectsPage from "@/app/projects/page";

describe("canonical portfolio pages", () => {
  it("provides the résumé PDF and direct contact on the homepage", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /résumé pdf/i })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: /rahulchand4299@gmail.com/i })).toHaveAttribute("href", "mailto:rahulchand4299@gmail.com");
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", "https://www.linkedin.com/in/-rahul-singh22/");
    expect(readFileSync("public/resume.pdf").subarray(0, 4).toString()).toBe("%PDF");
  });

  it("has only the profile and unified project page in its sitemap", async () => {
    const sitemap = await import("@/app/sitemap");
    const routes = sitemap.default().map(({ url }) => new URL(url).pathname);
    expect(routes).toEqual(["/", "/projects"]);
    render(<ProjectsPage />);
    expect(screen.getByRole("heading", { name: /independent projects/i })).toBeInTheDocument();
  });
});
