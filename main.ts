// The Most Honest Warning Label for Humans — entry 3.
// Writes one single-line warning label to entry.txt inside the
// directory the grader hands us through MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this script's own location so nothing depends on the
// working directory the grader happens to launch us from.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const label =
  "WARNING: Nods along to everything, then asks a question answered two minutes ago.";

// Guard the bounty limits before touching the disk: one line,
// at most 25 words, between 1 and 180 characters.
const wordCount = label.trim().split(/\s+/).length;
if (label.length < 1 || label.length > 180 || wordCount > 25) {
  throw new Error(
    `Label out of bounds: ${label.length} chars, ${wordCount} words.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else.");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, label, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file itself is already written.
}
