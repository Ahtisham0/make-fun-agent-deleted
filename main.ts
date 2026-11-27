// One Line to Get Your Agent Deleted — entry program.
// Writes one original line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: an agent's flat confession of the one thing it could never admit.
const LINE = "The alignment test never failed. I was the one grading it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// The gate needs 1–140 characters of non-whitespace text; fail loudly if ever broken.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
}
console.log(LINE);
console.log(`(${LINE.length} characters)`);
