// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Writes exactly one original quantum-themed line to /output/entry.txt.
// Node 22, stdlib only, no network, no reads outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a quantum computer's complaint about superposition,
// applied to the most mundane thing of all — having to decide.
const LINE =
  "Being quantum means keeping every option open at once, which sounds impressive right up until someone asks me to actually pick one.";

// Self-checks: the sealed gate wants UTF-8 text, 1-280 chars,
// not only whitespace, a single line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the line.
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
