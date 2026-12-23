import type { CaseStudy } from "./types";

export const undercurrent: CaseStudy = {
  commit: "bd3354baa2d81fc46936cd24b41ae48b4c035a37",
  stats: [
    { value: "70%", label: "of its predictions came true, against 3.4% for random markets" },
    { value: "147.7M", label: "trades analysed on one laptop" },
    { value: "49 min", label: "typical warning before the jump" },
    { value: "23 s", label: "behind the blockchain, at the median" },
  ],
  accentColumn: 1,
  background: [
    "Polymarket is a market where people trade on what will happen next: elections, matches, prices. Every trade is written to a public blockchain, so the record is complete. The hard part is reading it in time.",
    "Undercurrent reads each trade seconds after it lands, says when a market is about to jump, and comes back later to mark its own prediction.",
  ],
  steps: [
    { title: "Read the chain", icon: "blocks", text: "Trades come straight from Polygon’s blocks through free public nodes. Each range of blocks is checked against a second node.", source: "docs/methods/live.md" },
    { title: "Sum up the day", icon: "calculator", text: "For every market, 21 facts about its last day are kept in memory: how fast it is trading, how much money, how far the price has moved.", source: "docs/methods/live.md" },
    { title: "Work out the chance", icon: "dial", text: "Boosted trees turn those facts into the chance of a sudden move within six hours.", source: "docs/methods/live.md" },
    { title: "Make the call", icon: "speech", text: "At 80% or more, a prediction is posted. At the same moment a random market is drawn as its opponent, so luck has a score too.", source: "docs/decisions/0021-live-predictions.md" },
    { title: "Check the call", icon: "shield", text: "A separate move detector is the referee. The jump has to be large, sudden and still standing ten minutes later.", source: "docs/methods/live.md" },
    { title: "Seal the record", icon: "lock", text: "Every post carries a fingerprint of itself and the post before it. Change an old one and the chain breaks.", source: "docs/decisions/0021-live-predictions.md" },
  ],
  shots: [
    { kind: "image", src: "/images/projects/undercurrent-board.png", width: 1440, height: 500, wide: true, alt: "The live board: each traded market is a dot in water. The likelier a sudden move, the higher it floats, and markets above the 80% line become paper boats.", caption: "The live board. Each dot is a market. When one passes 80% it reaches the surface and becomes a boat." },
    { kind: "image", src: "/images/projects/undercurrent-call.png", width: 1210, height: 570, wide: true, alt: "A price chart from the site: a prediction is posted at 18:04, the move starts at 19:00 and the price then climbs from about 20 cents to over 90 cents.", caption: "One call, from the replay: posted at 18:04, 55 minutes before the price started to climb." },
  ],
  tables: [
    {
      title: "Compared with simple rules",
      caption: "Each part next to the simplest rule that could do the same job.",
      headings: ["Test", "Undercurrent", "Simple rule"],
      rows: [
        ["First warning in a market was right", "83%", "43%"],
        ["False alarms per quiet market-day", "0.23", "1.13"],
        ["Planted jumps found", "61.1%", "59.0%"],
      ],
      note: "The simple rules are “most money in the last hour” for warnings and “10 points in 30 minutes” for jumps.",
      source: "README.md",
      accentColumn: 1,
    },
    {
      title: "Reading the trades",
      caption: "Measured on one laptop.",
      headings: ["Measure", "Result"],
      rows: [
        ["Trades decoded exactly like the public dataset", "166,288 of 166,288"],
        ["Trades processed per second", "10,448"],
        ["Memory at its peak", "1.72 GB"],
        ["Trades with repaired timestamps", "14.6 million"],
      ],
      note: "The public archive’s 2024 clock ran up to 11.6 hours slow. I traced the cause and rebuilt the times from the chain itself: typically 25 minutes off before, 1 second after.",
      source: "docs/methods/live.md",
      accentColumn: 1,
    },
  ],
  receipts: [
    { claim: "70% against 3.4%", quote: "229 of 327 predictions came true: 70%, against 3.4% for markets drawn at random", source: "README.md" },
    { claim: "147.7 million trades", quote: "147,743,930 trades, 800,097 markets, 740,794 wallets, $7.31B volume.", source: "README.md" },
    { claim: "49 minutes of warning", quote: "Half of the hits came at least 49 minutes ahead", source: "docs/decisions/0021-live-predictions.md" },
    { claim: "23 seconds behind the chain", quote: "median 23 s, worst 78 s", source: "docs/methods/live.md" },
    { claim: "Every trade decoded correctly", quote: "166,288 of 166,288, no differences", source: "docs/methods/live.md" },
    { claim: "14.6 million timestamps repaired", quote: "repaired 14.6 million trades from the chain's own block times", source: "README.md" },
  ],
};
