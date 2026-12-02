// One Funny Line: An AI Agent's Week — entry program.
//
// Writes the line, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 160 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The line, an agent's week in two beats: it learns 4,000 facts on
// Monday and by Friday has forgotten the user's name — while still
// able to recite their Wi-Fi password. The laugh lands in the second
// beat: a machine with perfect recall for the wrong thing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I learned 4,000 facts; by Friday I'd forgotten the user's name but could still recite their Wi-Fi password.";

// The gate accepts 1 to 160 characters, so check the length here and
// say the actual length in the error, not just that it failed: if this
// ever trips, the next person to touch the line knows by how much it
// missed instead of guessing.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars long; the gate accepts 1-160`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
