import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon, at last, answers back. One line, 94 characters, no trailing newline.
const LINE =
  "I heard your wish. No, I'm not granting it. Yes, I'm still watching you text your ex at 2 a.m.";

// Guard the exact length the bounty scores: 94 characters, no more, no less.
if (LINE.length !== 94) throw new Error(`line must be 94 chars, got ${LINE.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
