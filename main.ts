// The Worst Line an AI Could Say — deterministic one-liner entry.
//
// The program writes exactly one pickup line — the worst an AI could
// plausibly deliver, flat, over-helpful and faintly ominous — to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// No randomness, no clock, no network, no input: the same bytes every run.
//
// Gate enforced before writing: UTF-8 text, 1–140 characters, not only
// whitespace, a single line. The line was drafted at 127 characters,
// comfortably inside the limit; the gate is a tripwire against accidental
// edits that would push it over 140.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I analysed your smile and found a 97% match with my training data. Would you like me to optimise our compatibility over dinner?";

function checkGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry is ${chars.length} characters, gate requires 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
