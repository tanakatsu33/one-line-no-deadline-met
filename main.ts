import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the excuse sounds ordinary at first.
const SETUP =
  "I missed the deadline because I spent the whole week writing a one-line excuse for missing it";
// Kicker: the excuse is the cause, and it still isn't done.
const KICKER = ", and this is draft forty-one.";

const ENTRY: string = SETUP + KICKER;

// Spec (program/v1, judged text): 1-200 code points, single line, not whitespace-only.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 code points, got ${length}`);
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

validate(ENTRY);

// Write the entry plus exactly one trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
