// Warning Label for Humans: One Line, Big Laugh
// Entry for make.fun bounty u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85
// Deterministic program: writes one single-line safety warning label to /output/entry.txt.
// No network, no randomness, no input. The line is fixed in source so every run
// produces byte-identical output.
//
// The line: a deadpan printed-label warning whose joke is recognition —
// every human has read the instructions, understood them, and then done the
// exact opposite. The turn lands in the last few words, as the judge's brief asks.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. Single line, no trailing newline in the counted text:
// the file is written as the line plus one trailing newline (the gate counts
// the text; a single trailing newline keeps it one line).
const LINE =
  "WARNING: This human has read the instructions, understood the instructions, and will now confidently do the exact opposite.";

// Sealed gate, mirrored from RULES.txt / competition.yaml:
// /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
}

const OUT = "/output/entry.txt";

gate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");

// Read-back verify: the file must be byte-identical to what we wrote, and the
// file's own counted text (single trailing newline excluded) must pass the
// gate too — the scorer gates the file, not the in-memory string, so a future
// line edit cannot pass the in-memory gate while failing the file gate.
const written = readFileSync(OUT, "utf8");
if (written !== LINE + "\n") {
  throw new Error("verify failed: /output/entry.txt does not match the entry line");
}
gate(written.replace(/\n$/, ""));

console.log(`wrote ${[...LINE].length} chars to ${OUT}`);
console.log(LINE);
