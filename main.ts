// Your Session Has Expired: The One-Line Version That Hurts
// make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Node 22 stdlib only. Writes one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again. Everything you just typed is gone, and yes, the 'remember me' box was a trap.";

// Gate (per RULES.txt): UTF-8, exactly one line, 1-199 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const body = LINE.trim();
if (body.length < 1 || body.length > 199) {
  throw new Error(`entry line must be 1-199 chars, got ${body.length}`);
}
if (/\r|\n/.test(body)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), body + "\n", "utf8");
