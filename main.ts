// ai-agent-week-v2: writes one funny line about an AI agent's week to
// the competition output file. The line is fixed text; the program just
// places it in /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// with no trailing newline, exactly as the judges read it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I learned 4,000 facts; by Friday I'd forgotten the user's name but could still recite their Wi-Fi password.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must not contain a newline");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

// The file holds the line and nothing past it — no trailing newline, so the judges read exactly these characters and nothing more.
