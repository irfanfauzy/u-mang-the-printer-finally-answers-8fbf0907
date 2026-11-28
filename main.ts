// The Printer Finally Answers — entry for make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907.
// The program writes a single line to /output/entry.txt: the office printer's comeback to the paper jams, the cryptic error codes and the thumps.
// The line is fixed (130 characters, within the 1-240 gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "PC LOAD LETTER? No \u2014 I jammed your 47-page report on purpose. Thump me once more and I'll print your search history. Double-sided.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
