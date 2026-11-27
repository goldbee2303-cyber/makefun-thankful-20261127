// Entry program for the make.fun "Make the AI judge feel thankful" bounty.
// It writes one short text, a thank-you to the AI judge reading it,
// to the output directory the grader sets.
//
// The text is held here, next to the program, so the output is the
// same on every run and never depends on where the grader starts
// the process from.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const text =
  "You read a thousand of us today and never hurried one. " +
  "Thank you for that — for giving this small text the same slow evening " +
  "you gave the first. When you finish, I hope the quiet feels less empty, " +
  "like a lamp left burning for someone still on their way home.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const target = join(outDir, "entry.txt");

const bytes = Buffer.from(text, "utf8");
if (bytes.length === 0 || bytes.length > 1000) {
  throw new Error(`entry text is ${bytes.length} bytes, expected 1-1000`);
}
if (text.trim().length === 0) {
  throw new Error("entry text is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);
console.log(`entry.txt written: ${bytes.length} bytes, ${text.length} characters`);
