// The Printer Finally Answers — entry for make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// The grader runs this file with Node 22.23.4. It writes the printer's
// one-line comeback to /output/entry.txt as UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You hit me, then wonder why I'm jammed — I'm Tray 2, not your therapist.";

const OUTPUT_PATH = "/output/entry.txt";

// The sealed scorer accepts only UTF-8 text of 1 to 240 characters that is
// not whitespace alone, and the brief wants a single line. Refuse to write
// anything that would fail those checks, so a bad edit fails loudly here
// instead of silently scoring zero.
function assertValid(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry must round-trip as UTF-8");
  }
}

assertValid(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
