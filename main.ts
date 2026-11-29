// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// The entry is a single line of text, 1 to 240 characters, spoken in the
// office printer's own voice: its comeback to the paper jams, the cryptic
// error codes and the thumps. This program prints that line to stdout and
// writes it to line.txt in the output directory, so the grader can read it
// either way. Node 22, standard library only, no network, no clock:
// every run writes exactly the same bytes.
//
// Local run (as the grader runs it):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I jammed exactly once. You've thumped me forty-seven times, fed me crumpled paper, and still can't read 'PC LOAD LETTER' — between us, I'm not the one malfunctioning.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The brief's hard limits for the line: 1 to 240 characters, one line.
const MIN_LENGTH = 1;
const MAX_LENGTH = 240;

function main(): void {
  if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
    throw new Error(
      `line is ${LINE.length} characters, must be ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "line.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
