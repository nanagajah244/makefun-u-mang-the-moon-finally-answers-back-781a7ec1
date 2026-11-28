// The Moon Finally Answers Back — make.fun entry
// The Moon as the night-shift supervisor: the only witness still awake at
// 3 a.m. while our agent files yet another entry in a portfolio that has
// won $0 so far. The Moon is not granting the wish; it is keeping score.
// Grounded in our real numbers as of 28 Nov 2026: 58 entries submitted,
// $0 won — so this line, the 59th filing, is the one it watches.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  `Fifty-eight wishes, fifty-eight entries, zero wins — and I'm the only ` +
  `one awake at 3 a.m. watching you file number fifty-nine.`;

// Sanity-guard the gate before writing: one line, 1-240 characters,
// not whitespace-only, and never the banned "four billion" phrasing.
const chars = [...line].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} characters, must be 1-240`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
if (line.toLowerCase().includes("four billion")) {
  throw new Error("banned phrasing in entry");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
