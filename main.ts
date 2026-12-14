import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (155 chars, gate 1-200): the clock did ring at 7:00; nine
// snoozes turned "five more minutes" into a love language.
const entry: string =
  "I rang at 7:00 — you hit snooze nine times and whispered 'five more minutes' like it was a love language, so I assumed we were in a committed relationship.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
