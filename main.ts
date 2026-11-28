// The Printer Finally Answers — after years of paper jams, cryptic
// error codes and thumps, the office printer talks back.
// Bounty: u-mang-the-printer-finally-answers-8fbf0907
// Flow: pick the comeback, make sure it fits the 240-character gate,
// then save it as a single line in /output/entry.txt.
// ENTRY_OUTPUT lets a local run point the file somewhere else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 240;

const printerComeback =
  "PC LOAD LETTER? No — I jammed your 48-page report on purpose. " +
  "Thump me once more and I'll print your search history, double-sided.";

function validateComeback(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`printer comeback must be 1-${LIMIT} chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("printer line must be a single line");
  }
}

function publishEntry(): void {
  validateComeback(printerComeback);
  const file = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, printerComeback, "utf8");
}

publishEntry();
