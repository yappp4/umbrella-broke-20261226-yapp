// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const excuse =
  "I did 100 drizzles for free, so that 40 km/h gust at 8:47 was my resignation letter, flipped inside out so you'd read it before your 9:00 meeting.";

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${excuse.length}`);
}
if (!here) throw new Error("entrypoint directory unresolved");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", { mode: 0o644 });
