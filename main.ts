// Explain Your Job to Grandma in One Line
// A prompt engineer, translated into grandma-world terms:
// manners first, a clever parrot, and one honest warning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one sentence, 23 words, under the 25-word limit.
// "Ask nicely" is the grandma-approved summary of prompt engineering,
// and the closing twist admits the parrot is not always truthful.
const line =
  "Grandma, I'm a prompt engineer — I ask a clever parrot inside the computer nicely until it writes essays and occasionally lies beautifully.";

// The grader tells us where output belongs; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Make sure the destination exists, then write the line as UTF-8
// with a trailing newline so the file ends cleanly. Trimming first
// guards against stray whitespace creeping in during future edits.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line.trim() + "\n", "utf8");

// A small confirmation for whoever runs this by hand.
console.log(`Wrote ${line.length} characters to ${outputPath}`);
