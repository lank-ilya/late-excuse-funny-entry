import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My cat sat on my alarm this morning, and honestly, the cat had the better argument.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
