// One Word From Grandma — entry writer.
// Writes exactly one word, "UNSUBSCRIBE", to entry.txt in the output dir.
// The word is the single word grandma would text about AI: the baffled,
// warm, one-tap escape hatch she actually reaches for when the robot
// keeps talking. No newline, no extra characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

const WORD = "UNSUBSCRIBE";

// Gate self-check: the entry must be UTF-8 text of 1-30 characters,
// not only white space, and exactly one word. Fail loudly instead of
// writing an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 30 ||
  WORD.trim() !== WORD ||
  /\s/.test(WORD)
) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), WORD, "utf8");
