// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse
// Entry for the make.fun bounty
// u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1
//
// The umbrella survived a hundred drizzles and gave up in the one real
// storm. This program writes its one-sentence excuse to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "After a hundred drizzles left dripping in your hallway, I had accrued exactly one storm of PTO, so mid-downpour, I took it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

process.umask(0o022);
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
