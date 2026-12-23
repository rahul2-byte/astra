import { fireEvent, render, screen, within } from "@testing-library/react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { navItems } from "@/content/site";
import { THEME_KEY } from "@/lib/theme";

// Node's own localStorage shadows jsdom's and is off by default, so give the tests a small one.
const stored = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => stored.get(key) ?? null,
  setItem: (key: string, value: string) => void stored.set(key, value),
});

describe("site header", () => {
  it("shows the pixel wordmark and the mono nav with the section anchors", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "rahul singh" })).toHaveAttribute("href", "/");
    const navigation = screen.getByRole("navigation", { name: /main navigation/i });
    expect(within(navigation).getAllByRole("link")).toHaveLength(navItems.length);
    for (const [label, href] of [
      ["Work", "/#experience"],
      ["Projects", "/#projects"],
      ["Skills", "/#skills"],
      ["Resume", "/#resume"],
      ["Contact", "/#contact"],
    ] as const) {
      expect(within(navigation).getByRole("link", { name: new RegExp(label, "i") })).toHaveAttribute("href", href);
    }
  });

  it("opens the full-screen menu with aria-expanded, focuses it, and closes on Escape", () => {
    render(<Header />);
    const menuButton = screen.getByRole("button", { name: "Menu" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveAttribute("aria-controls", "mobile-menu");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    const dialog = screen.getByRole("dialog", { name: /site menu/i });
    expect(within(dialog).getByRole("button", { name: /close/i })).toHaveFocus();
    for (const item of navItems) {
      expect(within(dialog).getByRole("link", { name: new RegExp(item.label, "i") })).toHaveAttribute("href", item.href);
    }

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });

  it("switches between light and dark paper and remembers the choice", () => {
    render(<Header />);
    expect(document.documentElement).not.toHaveAttribute("data-theme", "dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem(THEME_KEY)).toBe("light");
  });

  it("starts with no section underlined (no scroll position yet)", () => {
    render(<Header />);
    const navigation = screen.getByRole("navigation", { name: /main navigation/i });
    expect(navigation.querySelector("[aria-current]")).toBeNull();
  });

  it("marks header and footer as quiet zones and keeps the footer to one compact row", () => {
    const { container: h } = render(<Header />);
    expect(h.querySelector("header")).toHaveAttribute("data-bg-quiet");
    const { container: f } = render(<Footer />);
    const footer = f.querySelector("footer");
    expect(footer).toHaveAttribute("data-bg-quiet");
    for (const name of ["Work", "Projects", "Skills", "Resume", "Contact", "LinkedIn", "GitHub", "Email"]) {
      expect(within(footer as HTMLElement).getByRole("link", { name })).toBeInTheDocument();
    }
    expect(footer?.textContent).toContain("© 2026");
    expect(footer?.querySelectorAll("[data-flower]")).toHaveLength(12);
  });
});
