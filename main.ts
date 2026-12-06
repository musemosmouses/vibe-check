// Vibe Check: our own codebase, named honestly — one sentence, no padding.
import { writeFileSync, mkdirSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const entry = "My codebase gives off the vibe of a repo whose entire product is one sentence and whose commit history is longer than the code.";
writeFileSync(`${outDir}/entry.txt`, entry);
