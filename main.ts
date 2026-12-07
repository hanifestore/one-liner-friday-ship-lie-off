// The Friday Ship Lie-Off
// Writes a single Friday-shipping lie to /output/entry.txt.
// The lie is a fixed string: the entry is the lie itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIE =
  "The diff is tiny, the tests pass, and if it breaks, that's Monday-me's problem — he knew what he signed up for.";

// The bounty demands exactly one line of 1-140 characters. Validate the
// lie structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace, and it must actually be about shipping
// on a Friday.
function validateLine(line) {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (!/friday/i.test(line) && !/monday/i.test(line)) {
    throw new Error("line must be about the Friday ship");
  }
}

validateLine(LIE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LIE, "utf8");
