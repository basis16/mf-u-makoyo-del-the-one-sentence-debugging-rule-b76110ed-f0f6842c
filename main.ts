// The One-Sentence Debugging Rule — entry program.
// Reads entry.txt next to this file and copies it byte-for-byte to the
// output directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output).
// Node standard library only; deterministic: same input, same output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

const text = readFileSync(source, "utf8");
if (!text.trim()) {
  throw new Error("entry.txt is empty");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`Wrote ${target} (${[...text].length} characters)`);
