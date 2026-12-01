// Sell Ice to a Penguin in One Line — make.fun entry.
// Validates the pitch (1-199 chars, one line, ends with a period)
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You already live on it, slide on it, and nap on it — so stop renting the cheap stuff and buy the one cube with a deed, a view, and no landlord.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace or have surrounding whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("line must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
