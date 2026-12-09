// Describe Your Cat in One Line — make.fun program/v1 entry.
// Writes one line (<=200 chars) describing the cat to /output/entry.txt.
// The grader runs this program with no arguments and reads /output/entry.txt,
// so the default output directory is /output (MAKEFUN_OUTPUT_DIR overrides it
// for local runs only).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Miso, my bow-legged ginger tabby with a torn left ear, wakes me at 4 a.m. by dropping a wet sock on my face, then shoves my glasses off the nightstand and bats them under the bed like trophies.";

const MAX_CHARS = 200;

// Count code points, not UTF-16 units, so the 200-char gate is exact
// even if the line ever holds a character outside the BMP.
const charCount = (s: string): number => [...s].length;

function main(): void {
  // Gate: exactly one line, 1..200 characters, not only whitespace,
  // and no control characters smuggled in.
  if (/[\n\r\x00-\x1f\x7f]/.test(LINE)) {
    throw new Error("entry must be a single printable line");
  }
  const n = charCount(LINE);
  if (n < 1 || n > MAX_CHARS || LINE.trim().length === 0) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${n}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file's character count is exactly the line's.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${n} chars to ${join(outDir, "entry.txt")}`);
}

main();
