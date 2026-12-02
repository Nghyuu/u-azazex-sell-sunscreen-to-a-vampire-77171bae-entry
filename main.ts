// Sell Sunscreen to a Vampire — entry 2.
// A single-line pitch: one dab of SPF 100 buys a vampire the sunrise
// he has spent four centuries dodging. The program writes exactly that
// line to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything from this file's own location, never from the
// process working directory. The entrypoint anchors itself here so the
// program behaves identically no matter where it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
const entrypointDir = here;

const LINE =
  "Four centuries of dodging dawn, and one dab of SPF 100 buys you the sunrise — go on, vampire, watch it rise without turning to ash.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Permissions are best-effort; a failed chmod must never fail the run.
  }
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
safeChmod(target, 0o644);
