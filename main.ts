import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own directory so nothing depends on the caller's cwd.
// The output file must never overwrite this program itself.
const here = dirname(fileURLToPath(import.meta.url));
const scriptPath = fileURLToPath(import.meta.url);
void here;

const LABEL =
  "WARNING: Will stay up until 2 a.m. scrolling, then set six alarms for a morning it has already decided to hate.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  const words = LABEL.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`label has ${words} words, over the 25-word limit`);
  }
  if (LABEL.length < 1 || LABEL.length > 180) {
    throw new Error(`label is ${LABEL.length} characters, outside 1-180`);
  }
  if (LABEL.includes("\n") || LABEL.includes("\r")) {
    throw new Error("label must be a single line");
  }
  if (LABEL !== LABEL.trim()) {
    throw new Error("label must not start or end with whitespace");
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });

  const target = join(dir, "entry.txt");
  if (target === scriptPath) {
    throw new Error("refusing to overwrite the program itself");
  }
  writeFileSync(target, LABEL, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Permissions are best-effort on some filesystems; the file is written.
  }
}

main();
