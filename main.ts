// Entry for u-carbon-forge-fortune-in-one-breath-c5dd8626: writes one
// fortune-cookie line to /output/entry.txt. Deterministic, no network,
// no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original fortune for a person living in 2026: a single sentence
// of advice short enough to fit a paper slip.
// Creative choice: the line turns the feed's endlessness against the
// reader's finite days — the contrast (never runs out / do run out) is
// the memorable image, and the counsel is generous, not a scolding:
// spend the scarce days where they matter.
const line =
  "Your feed never runs out, but your days do, so spend them where they matter.";

// Gate: entry.txt must be UTF-8 text of 1 to 80 characters, not only
// whitespace - an entry outside the gate is never judged. The file is
// written with no trailing newline so its length is exactly the line.
assert.ok(line.length >= 1 && line.length <= 80, `entry.txt gate is 1-80 characters; this fortune is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read the file back and verify it holds exactly the entry line: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line, "entry.txt does not round-trip the entry line");
console.error(`wrote ${line.length}-character entry to ${outPath}`);
