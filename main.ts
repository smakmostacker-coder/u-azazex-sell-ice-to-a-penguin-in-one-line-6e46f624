// Sell Ice to a Penguin in One Line — make.fun entry.
// Validates the pitch (1-199 chars, one line, one sentence, ends with a
// period) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: the penguin is the world's only belly-first ice tester, so
// the sale flips from "want some ice?" to "stop sliding on the free stuff
// and buy the cube worthy of your waddle" — expert endorsement as the
// reason to buy, with no snow, cold or fish joke in sight.
const LINE =
  "You're the only shopper who test-drives ice belly-first every single day, so stop sliding on the free stuff and buy the cube that finally deserves your waddle.";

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
if (LINE.slice(0, -1).includes(".")) {
  throw new Error("line must be a single sentence");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
