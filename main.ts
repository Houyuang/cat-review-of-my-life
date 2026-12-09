import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the review a cat would write about its human's
// life choices. Kept as a single string so the file and stdout are
// byte-identical by construction.
const ENTRY =
  "I give one star: 12 years, 3 jobs, 1 mortgage \u2014 and the only promotion you've earned is my lap, which you keep abandoning for a laptop that never purred.";

// Fail loudly rather than emit an entry the gate would reject.
if ([...ENTRY].length > 199 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-199 non-whitespace characters, got ${[...ENTRY].length}`
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
