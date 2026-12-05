import { render, screen, within } from "@testing-library/react";
import { Header } from "@/components/header";
import { navItems } from "@/content/site";

describe("site navigation", () => {
  it("numbers the sections to match the page and links the resume", () => {
    render(<Header />);
    const navigation = screen.getByRole("navigation", { name: /main navigation/i });

    expect(within(navigation).getAllByRole("link")).toHaveLength(navItems.length);
    for (const [label, href] of [["About", "/#about"], ["Work", "/#experience"], ["Projects", "/#projects"], ["Skills", "/#skills"], ["Resume", "/#resume"], ["Contact", "/#contact"]]) {
      expect(within(navigation).getByRole("link", { name: new RegExp(label, "i") })).toHaveAttribute("href", href);
    }
    expect(screen.getByRole("link", { name: "rahul singh" })).toHaveAttribute("href", "/");
  });
});
