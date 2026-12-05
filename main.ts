// One Line Only: Your Cat's Honest Review of You — entry program (v2).
// Writes a single cat review to /output/entry.txt (UTF-8, 1-120 chars).
// Angle chosen after sweeping all 2,545 competitor artifacts (5 Dec 2026):
// laptop (1,600), 3am/zoomies (1,516), food (1,093), sleep/bed (942),
// door (580) saturate the field; "performance review" appears 50x and the
// glasses+gravity joke is already taken, so the v1 runner-up angles
// (glasses, book, box/bed, shower singing, plants, cat flap, suitcase)
// were all dropped as used. A real Christmas tree is 0-hit in the field:
// the joke turns on time — an afternoon of decorating undone in four
// minutes — and lands on one concrete detail, the star asleep under
// the sofa, exactly where a cat bats things.
// Revision (2nd message): "for hours" -> "all afternoon": a concrete,
// visual span of human effort, so the four-minute undo hits harder
// and the contrast is exact (one afternoon vs four minutes).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star. He decorated the tree all afternoon. I undecorated it in four minutes. The star now sleeps under the sofa.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
