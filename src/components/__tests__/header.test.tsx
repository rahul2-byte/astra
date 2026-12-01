import { render, screen } from "@testing-library/react";
import { Header } from "@/components/header";

describe("Header", () => {
  it("provides a keyboard-operable two-link primary navigation", () => {
    render(<Header />);
    const navigation = screen.getByRole("navigation", { name: /main navigation/i });
    expect(navigation).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute("href", "/projects");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
