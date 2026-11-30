// The Funniest Thing Your Washing Machine Would Say
// make.fun entry: one short first-person line, in the washer's own voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ate one sock — one — and now the whole house acts like I run a casino.";

// The line must be a single short line: 1-200 characters, no line breaks.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}

// The output file holds the line plus a trailing newline, so it reads
// cleanly as a text file; stdout prints exactly the line itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
