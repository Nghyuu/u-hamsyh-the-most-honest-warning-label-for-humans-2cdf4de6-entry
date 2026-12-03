// The Most Honest Warning Label for Humans — entry program.
//
// Writes one warning label, a single line of plain text, to entry.txt
// inside the output directory the kit provides.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const label =
  "WARNING: Will insist it is fine while running on three hours of sleep and one cup of coffee.";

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
  // Permissions are best-effort; the file content is what matters.
}

void here;
