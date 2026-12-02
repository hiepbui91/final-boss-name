import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final boss of the game is not one creature but a multitude:
// a hollow choir — countless voices singing in unison from an empty
// place, the last thing the player hears before the final encounter.
const NAME = "The Hollow Choir";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const words = NAME.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1..3 words, got ${words.length}`);
}

const text = NAME + "\n";
if (NAME.length < 1 || NAME.length > 60) {
  throw new Error(`entry length ${NAME.length} is outside 1..60`);
}
if (!NAME.trim()) {
  throw new Error("entry name must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${NAME.length} chars): ${NAME}`);
