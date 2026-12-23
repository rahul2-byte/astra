import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import {
  Button,
  Card,
  Caveat,
  Chip,
  DataTable,
  KeyValueList,
  Kicker,
  PixelFlowerRow,
  SectionHeading,
  StatStrip,
  Tabs,
  Terminal,
} from "@/components/ui";

afterEach(cleanup);

describe("ui primitives", () => {
  it("renders Button as a link and keeps its href on the primary variant", () => {
    render(<Button href="/projects/fin-ai" variant="primary">View code ↗</Button>);
    const link = screen.getByRole("link", { name: "View code ↗" });
    expect(link).toHaveAttribute("href", "/projects/fin-ai");
  });

  it("marks external buttons and supports download", () => {
    render(
      <>
        <Button href="https://github.com/example" external variant="secondary">GitHub ↗</Button>
        <Button href="/cv.pdf" download variant="ghost" size="sm">Download PDF</Button>
      </>
    );
    const external = screen.getByRole("link", { name: "GitHub ↗" });
    expect(external).toHaveAttribute("target", "_blank");
    expect(external).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(screen.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download");
  });

  it("renders Chip in every tone", () => {
    render(
      <>
        <Chip>Python</Chip>
        <Chip tone="accent">evals</Chip>
        <Chip tone="live">live demo</Chip>
      </>
    );
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("evals")).toBeInTheDocument();
    expect(screen.getByText("live demo")).toBeInTheDocument();
  });

  it("renders SectionHeading as an h2 with the index and an optional action", () => {
    render(<SectionHeading index="01" title="About" id="about" action={<a href="https://example.com/about">permalink</a>} />);
    const heading = screen.getByRole("heading", { level: 2, name: /01[\s/]*About/i });
    expect(heading).toHaveAttribute("id", "about");
    expect(within(heading).getByText("01")).toBeInTheDocument();
    expect(within(heading).getByText("/")).toBeInTheDocument();
    expect(within(heading).getByRole("link", { name: "permalink" })).toHaveAttribute("href", "https://example.com/about");
  });

  it("renders Kicker, StatStrip, Card, Terminal, Caveat, KeyValueList and DataTable", () => {
    render(
      <>
        <Kicker>Financial research · Applied AI</Kicker>
        <StatStrip
          items={[
            { value: "143/150", label: "terminal success", accent: true },
            { value: "45.7 s", label: "p50" },
            { value: "9", label: "tools" },
            { value: "7", label: "limited-evidence exits" },
          ]}
        />
        <Card href="/projects/fin-ai"><span>fin-ai case study</span></Card>
        <Terminal
          title="fin-ai run"
          lines={[
            { kind: "cmd", text: "fin-ai research <NSE/BSE ticker>" },
            { kind: "step", text: "evidence_check", status: "fail-closed" },
            { kind: "note", text: "→ report or limited-evidence result" },
            { kind: "fail", text: "3 unsupported — report refused" },
            { kind: "note", text: "cached responses replayed" },
          ]}
        />
        <Caveat>Local CLI prototype, not an investment product.</Caveat>
        <KeyValueList
          rows={[
            { label: "Deterministic routes", value: "routes.yaml", href: "/projects/fin-ai" },
            { label: "Fail-closed checks", value: "evidence_check" },
          ]}
        />
        <DataTable
          caption="methods compared"
          columns={["method", "params", "artifact"]}
          rows={[
            ["Head only", "592,130", "2.4 MB"],
            [{ text: "Custom LoRA", accent: true }, "887,042", "3.57 MB"],
          ]}
        />
      </>
    );

    expect(screen.getByText("Financial research · Applied AI")).toBeInTheDocument();
    expect(screen.getByText("143/150")).toBeInTheDocument();
    expect(screen.getByText("terminal success")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "fin-ai case study" })).toHaveAttribute("href", "/projects/fin-ai");
    expect(screen.getByText("fin-ai research <NSE/BSE ticker>")).toBeInTheDocument();
    expect(screen.getByText("fail-closed")).toBeInTheDocument();
    expect(screen.getByText(/report or limited-evidence result/)).toBeInTheDocument();
    expect(screen.getByText(/3 unsupported/)).toBeInTheDocument();
    expect(screen.getByText("CAVEAT")).toBeInTheDocument();
    expect(screen.getByText("Local CLI prototype, not an investment product.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Deterministic routes/ })).toHaveAttribute("href", "/projects/fin-ai");
    expect(screen.getByText("Fail-closed checks")).toBeInTheDocument();
    const table = screen.getByRole("table", { name: "methods compared" });
    expect(within(table).getByText("Custom LoRA")).toBeInTheDocument();
    expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
  });

  it("renders PixelFlowerRow as an aria-hidden row of SVG flowers", () => {
    const { container } = render(<PixelFlowerRow />);
    const row = container.firstElementChild;
    expect(row).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll("svg").length).toBeGreaterThan(5);
  });

  it("switches Tabs panels on click and with arrow keys", () => {
    render(
      <Tabs
        tabs={[
          { id: "outcomes", label: "Outcomes", content: <p>terminal success 143/150</p> },
          { id: "latency", label: "Latency", content: <p>p50 45.7 s</p> },
        ]}
      />
    );
    const tablist = screen.getByRole("tablist");
    const outcomes = within(tablist).getByRole("tab", { name: "Outcomes" });
    const latency = within(tablist).getByRole("tab", { name: "Latency" });

    expect(outcomes).toHaveAttribute("aria-selected", "true");
    expect(outcomes).toHaveAttribute("tabindex", "0");
    expect(latency).toHaveAttribute("tabindex", "-1");
    expect(screen.getByText("terminal success 143/150")).toBeVisible();

    const controls = outcomes.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    expect(document.getElementById(controls as string)).toHaveAttribute("role", "tabpanel");

    fireEvent.click(latency);
    expect(latency).toHaveAttribute("aria-selected", "true");
    expect(outcomes).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("p50 45.7 s")).toBeVisible();
    expect(screen.getByText("terminal success 143/150")).not.toBeVisible();

    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(outcomes).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tablist, { key: "ArrowLeft" });
    expect(latency).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tablist, { key: "Home" });
    expect(outcomes).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tablist, { key: "End" });
    expect(latency).toHaveAttribute("aria-selected", "true");
  });
});
