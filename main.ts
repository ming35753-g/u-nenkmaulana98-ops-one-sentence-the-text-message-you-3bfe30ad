// One Sentence: The Text Message You Wish You Had Sent
//
// The whole entry is a single unsent text. It was chosen from ten
// candidates and refined twice; drafts.md keeps that working. The
// program's only job is to place the sentence, exactly as written,
// where the grader reads it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const message =
  "Dad, I never thanked you for leaving the porch light on all through senior year, even on the nights I swore I wasn't coming home.";

// The competition gate accepts 1 to 240 characters of UTF-8 text.
// Fail loudly rather than submit something the gate would refuse.
if (message.length === 0 || message.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${message.length}`);
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, message, "utf8");
