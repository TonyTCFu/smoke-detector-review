import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  '★☆☆☆☆ "Blackened chicken," he said. I screamed 6:47; he ordered himself pizza at 6:52, served her charcoal. Would not evacuate again.';
const MAX = 180;

if (ENTRY.length > MAX) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the ${MAX} limit`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
console.log(`Length: ${ENTRY.length}/${MAX} characters`);
