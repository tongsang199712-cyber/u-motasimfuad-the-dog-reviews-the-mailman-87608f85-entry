// The Dog Reviews the Mailman — make.fun bounty entry
// u-motasimfuad-the-dog-reviews-the-mailman-87608f85
//
// The entry is a single funny one-line review that a dog gives the mailman,
// under 200 characters. This program writes that one line to
// /output/entry.txt, exactly as the bounty gate requires: UTF-8 text of
// 1 to 200 characters, a single line, no trailing newline. The dog's
// grievance is simple: the mailman comes every day, never stays for belly
// rubs, and once tried to hand over a box instead of a treat. The dog
// barked. The mailman left. One star.
//
// The line is held in a single const so the written file is byte-for-byte
// identical to the source of truth, and the program validates it before
// and after writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "One star. He comes every day, never stays for belly rubs, and yesterday he tried to hand me a box instead of a treat. I barked. He left. Coward.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}

// Read-back verification: the file on disk must be byte-for-byte identical
// to the line in the source. Any mismatch (extra newline, encoding change,
// truncation) fails loudly instead of submitting a corrupted entry.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: expected ${LINE.length} chars, got ${readBack.length} chars`
  );
}
if (readBack.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
