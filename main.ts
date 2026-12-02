// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
//
// The program writes exactly one line of sales copy to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The line pitches sunscreen to a
// vampire who has spent centuries avoiding daylight and now has a
// perfectly ordinary reason to want it back: the morning school run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch, in full. One line, no trailing newline.
const LINE =
  "One dab of SPF 100 and the 8 a.m. school run stops being a death sentence — daylight, finally on your terms, vampire.";

// The entrypoint lives at the repo root; resolve it from this file's URL,
// never from the working directory.
const rootDir = fileURLToPath(new URL(".", import.meta.url));
void rootDir;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Create the output directory if needed; never delete it.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Make the file readable by the grader; never touch the dir itself.
  try {
    chmodSync(outPath, 0o644);
  } catch {
    // Best effort only — a failed chmod must not fail the run.
  }
}

main();
