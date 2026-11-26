import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One pickup line, spoken by the vending machine itself.
// Machine world: the hum, the glass, the coils spinning to drop a
// snack, and the classic human move of shaking a stuck machine.
// Punch lands on the last words: the snack falls, and so does the machine.
const line =
  "I hum all day behind glass holding snacks hostage, but for you my coils are already spinning — press B4, I'm already falling.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
