// The Solana One-Liner Open — entry program.
// Writes one line of copy pitching Solana to /output/entry.txt.
// The line names something real the network does well (thousands of
// transactions a second for less than a penny) in an image a first-timer
// can picture: a payment settling before the barista finishes pouring.

import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Solana settles your payment before the barista finishes pouring — thousands of transactions a second, for less than a penny.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1–200 gate`);
}
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
