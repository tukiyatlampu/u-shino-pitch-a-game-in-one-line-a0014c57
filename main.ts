// One-line game pitch for make.fun's "Pitch a Game in One Line" bounty.
// The program writes exactly one pitch line (at most 140 characters) to
// /output/entry.txt — the whole entry. No input, no randomness, no network,
// no clock, so the output is identical on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Redaction: Cross out 4 words in Ada's testimony. Each walks into court as a suspect. By the fourth, she forgets you're her lawyer.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Require a single line, a named game title, and a
// length inside the limit before writing anything.
const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error("Line is " + LINE.length + " characters, outside the 1-140 limit.");
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}
if (!LINE.startsWith("Redaction:")) {
  throw new Error("Line must name the game in its title.");
}
if (LINE.includes("  ")) {
  throw new Error("Line must not contain double spaces: every word earns its place.");
}

// The grader reads /output/entry.txt (honour MAKEFUN_OUTPUT_DIR when set);
// stdout keeps the line so local runs stay checkable by eye.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// The gate counts the file's characters: no trailing newline, so the file
// must hold exactly the line, byte for byte. Verified locally: 130 chars,
// inside the 1-140 limit, deterministic across runs.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte.");
}

console.log(LINE);
