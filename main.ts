import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line forecasting how chaotic the 2027 economic crisis will be:
// a street-level price scene, one specific number, a spoken quote,
// and the twist landing in the last words.
const line =
  "By March 2027 a loaf costs $18, the shelf is empty, and the cashier shrugs: 'That's the cheap one — you're holding next week's rent.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
