// One Star for Monday — make.fun entry (u-clever-harbor-75-one-star-for-monday-9ead4a61)
//
// The entry is a one-star restaurant review of Monday, written as though
// Monday were a restaurant:
//   "Monday's check came with a surcharge labeled "Week Ahead Fee."
//    No refund. No appeal. Five more days."
// 17 words, 100 characters. The joke is a junk fee with a name: the
// restaurant bills you for the whole week ahead, then refuses any appeal.
// "Five more days" pins it to Monday alone — no other day of the week has
// five days left in front of it — and the staccato triple ending is the
// part someone retypes into the group chat whole.
//
// The program writes that single line to /output/entry.txt. It validates
// the entry against the bounty gate before writing: UTF-8 text, 1 to 180
// characters, at most 25 words, one line, no leading or trailing white
// space. Anything else fails loudly instead of shipping a gate-invalid
// entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday's check came with a surcharge labeled \"Week Ahead Fee.\" No refund. No appeal. Five more days.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS}-character gate`,
    );
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(
      `entry is ${words} words, over the ${MAX_WORDS}-word gate`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.includes("\t")) {
    throw new Error("entry must not contain tab characters");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing white space");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const words = ENTRY.split(/\s+/).filter(Boolean).length;
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(
    `wrote ${ENTRY.length}-character, ${words}-word entry to ${join(outDir, "entry.txt")}`,
  );
}

main();
