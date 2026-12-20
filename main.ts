// What Your 6 AM Alarm Clock Wants to Tell You
// One sentence, written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You set me for 6:00, snoozed me four times, and still expect me to believe 'just five more minutes' like I haven't heard it every morning this year.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`gate: ${chars} chars`);
  console.log(`entry.txt: ${chars} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  checkGate(entry);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

main();
