// houseplant-complaint — make.fun entry for the
// "The Houseplant's Complaint, One Line" bounty
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb).
//
// The whole entry is one text message from a thirsty houseplant to
// its owner after a week without water: desert soil, leaves
// auditioning for autumn, and the sting saved for the last word —
// the owner just bought another plant.
//
// The program writes that line to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 140 characters (and the judge
// brief caps the message at 20 words; this one is 19). The complaint
// stays in the plant's voice throughout — soil, leaves, thirst — and
// the last word is the accusation, not a plea for water.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day seven. My soil is a desert, my leaves are auditioning for autumn, and you just bought another plant.";

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
