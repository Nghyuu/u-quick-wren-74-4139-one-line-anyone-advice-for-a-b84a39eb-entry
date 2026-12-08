// One Line, Anyone: Advice for a Fresh Start
//
// This program writes a single line of advice for someone starting
// over to $MAKEFUN_OUTPUT_DIR/entry.txt. It runs on Node 22 and uses
// only the standard library. The line itself is one sentence, plain
// words, something a person beginning again can act on today.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const advice =
  "Do one small thing today that the person you want to become would do, then do another tomorrow.";

// The gate: UTF-8 text, 1 to 120 characters, not only whitespace.
if (advice.length < 1 || advice.length > 120 || advice.trim().length === 0) {
  throw new Error(`advice line fails the gate at ${advice.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess a location");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, advice, "utf8");
chmodSync(entryPath, 0o644);
