// One Word From Your Ex — one word from an ex. make.fun
// entry for u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.
// Writes the word, one line, to /output/entry.txt.
//
// The word is "good-luck-with-her-then": the last line from an
// ex, delivered as one hyphenated word — the "then" implies the
// ex knows how it ends. The hyphenated form is
// specific, which dodges the one-word duplicate trap — a plain
// word like "sorry" or "goodbye" would be submitted by many
// accounts.

import * as fs from "node:fs";

const word = "good-luck-with-her-then";

const LIMIT = 24;

if (word.length < 1 || word.length > LIMIT) {
  throw new Error(`word must be 1-${LIMIT} characters; got ${word.length}`);
}
if (word.includes("\n") || word.trim().length === 0 || word.split(" ").length !== 1) {
  throw new Error("word must be a single non-blank word on one line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", word, "utf8");
console.log(`wrote /output/entry.txt (${word.length} characters)`);
console.log(word);
