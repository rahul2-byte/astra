import { createHash } from "node:crypto";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import { demos } from "@/components/play";
import { chain, checkDraft, fuse, sha256, trainable } from "@/components/play/rules";
import { GameCard } from "@/components/projects/game-card";
import { projects } from "@/content/projects";

afterEach(cleanup);

function play(slug: string) {
  const { Demo } = demos[slug];
  render(<Demo />);
}
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

describe("demo rules", () => {
  it("hashes exactly like SHA-256, across block boundaries and accents", () => {
    for (const text of ["", "abc", "20.0¢ to 29.3¢", ...[55, 56, 63, 64, 65, 200].map((n) => "x".repeat(n))]) {
      expect(sha256(text)).toBe(createHash("sha256").update(text).digest("hex"));
    }
  });

  it("breaks the edited post and every later one, but none before it", () => {
    const before = chain(["a", "b", "c", "d"]);
    const after = chain(["a", "B", "c", "d"]);
    expect(after.map((hash, i) => hash === before[i])).toEqual([true, false, false, false]);
  });

  it("refuses loose numbers and unknown facts, and leaves names with digits alone", () => {
    const facts = { "price.close": "412.30" };
    expect(checkDraft("Closed at [[fact:price.close]].", facts).refused).toBe(false);
    for (const draft of ["The CSF2 group had no news.", "See rule_7 and x86."]) expect(checkDraft(draft, facts).refused).toBe(false);
    expect(checkDraft("Up 3bn-5 or 5%6", facts).pieces.filter(({ kind }) => kind === "loose").map(({ text }) => text)).toEqual(["3bn", "5", "5%", "6"]);
    for (const draft of ["Profit grew 40%.", "Worth 3bn", "It fell -2.5 today", "Down .5", "Closed at [[fact:price.open]].", "It went a+5", "5%6"]) expect(checkDraft(draft, facts).refused).toBe(true);
  });

  it("counts LoRA weights the way the study does", () => {
    expect(trainable(8)).toBe(887_042);
  });

  it("puts a film several lists agree on above one list's favourite", () => {
    const [first, second] = fuse([["Solo", "Shared"], ["Shared"]]);
    expect(first).toEqual({ name: "Shared", score: 1 / 62 + 1 / 61, votes: 2 });
    expect(second).toEqual({ name: "Solo", score: 1 / 61, votes: 1 });
  });
});

describe("demos", () => {
  it("has one for every project", () => {
    expect(Object.keys(demos).sort()).toEqual(projects.map(({ slug }) => slug).sort());
  });

  it("Undercurrent catches a rewritten post", () => {
    play("undercurrent");
    expect(screen.getAllByText("sealed")).toHaveLength(4);
    fireEvent.change(screen.getByRole("textbox", { name: "Post at 18:46" }), { target: { value: "Still 80% sure" } });
    expect(screen.getAllByText("broken")).toHaveLength(3);
    expect(screen.getByRole("status")).toHaveTextContent("You changed the 18:46 post, and 3 fingerprints no longer match.");
    press("Undo");
    expect(screen.getAllByText("sealed")).toHaveLength(4);
  });

  it("Tripline keeps score across all 11 updates", () => {
    play("tripline");
    press("Poisoned label");
    expect(screen.getAllByText("Alarm!")).toHaveLength(3);
    press("Send all 11");
    expect(screen.getAllByText(/ of 11$/).map((el) => el.textContent)).toEqual(["10 of 11", "8 of 11", "1 of 11"]);
  });

  it("FIN-AI refuses an invented number and prints a looked-up one", () => {
    play("fin-ai");
    expect(screen.getByRole("status")).toHaveTextContent(/^Published/);
    press("Invent a profit");
    expect(screen.getByRole("status")).toHaveTextContent("Refused. Nobody looked up 40%, so nothing is published.");
    press("Reset");
    press("Use a real fact");
    expect(screen.getAllByText("412.30")).toHaveLength(2);
    expect(screen.getByRole("status")).toHaveTextContent(/^Published/);
  });

  it("LoRA counts up with the rank", () => {
    play("lora-reproduction");
    expect(screen.getByText("887,042")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "7 of 1,000 squares are lit" })).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider"), { target: { value: "6" } });
    expect(screen.getByText("2,951,426")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "+ Rank" })).toBeDisabled();
  });

  it("the film list follows the models that are switched on", () => {
    play("movie-recommendation-system");
    const first = () => within(screen.getByRole("status")).getAllByRole("listitem")[0].textContent;
    expect(first()).toContain("Arrival");
    for (const name of ["ALS", "Item graph", "Two-tower"]) press(name);
    expect(first()).toContain("Contact");
    press("Content");
    expect(screen.getByRole("status")).toHaveTextContent("No models, no list.");
  });

  it("the chatbot drops fake citations, and the answer when none are left", () => {
    play("document-qa-chatbot");
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/Partial, Risk Informed.*p\. 31kept.*p\. 99removed/);
    press("Only fakes");
    expect(status).toHaveTextContent("I couldn’t find this in the documents.");
    expect(status).not.toHaveTextContent("Partial, Risk Informed");
  });
});

describe("game card", () => {
  it("flips, hides the side that is turned away, and takes focus along", async () => {
    render(<ol><GameCard project={projects[1]} /></ol>);
    const front = screen.getByRole("button", { name: "Flip the Tripline card to read the story" });
    const back = screen.getByRole("button", { name: "Flip the Tripline card back" });
    expect(front.closest("[inert]")).toBeNull();
    expect(back.closest("[inert]")).not.toBeNull();
    fireEvent.click(front);
    await act(() => new Promise((done) => { requestAnimationFrame(() => done(undefined)); }));
    expect(front.closest("[inert]")).not.toBeNull();
    expect(back.closest("[inert]")).toBeNull();
    expect(back).toHaveFocus();
  });
});
