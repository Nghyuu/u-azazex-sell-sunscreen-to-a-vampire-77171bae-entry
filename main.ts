import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything relative to this file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const PITCH =
  "One dab of SPF 100 and your beach selfie is finally taken in daylight \u2014 no ash, no burn, just a vampire with a tan and 10,000 likes.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // chmod is best-effort: some filesystems do not support it.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // The pitch must be a single line of at most 199 characters.
  if (PITCH.length > 199 || PITCH.includes("\n")) {
    throw new Error("pitch must be a single line of at most 199 characters");
  }

  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, PITCH, "utf8");
  safeChmod(outFile, 0o644);
}

main();
