// The Worst Sentence in a Code Review — make.fun entry.
// Writes a single 280-characters-or-fewer sentence from a code review to
// /output/entry.txt. Deterministic: the same line every run.
// The sentence stings because it is specific and spoken like a real
// reviewer: cheerful praise, then a "nit" that indicts the author's
// variable-naming archaeology — data2_final_FINAL_v3 — and makes the next
// reader the victim who has to apologize for it. The line is 115
// characters, inside the 280-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Nice work! One nit: could you rename data2_final_FINAL_v3 to something the next person won't have to apologize for?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
