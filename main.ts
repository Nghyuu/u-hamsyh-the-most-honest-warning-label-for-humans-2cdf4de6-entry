import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own directory from its module URL, so the program
// never depends on the process working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR environment variable is not set");
}

mkdirSync(outDir, { recursive: true });

const label =
  "WARNING: Will insist it is fine while running on three hours of sleep and one cup of coffee.";

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, label, "utf8");

try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the file content is already written.
}
