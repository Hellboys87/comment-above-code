import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The comment above the code.
const line =
  "// Do not refactor this. Nobody knows why it works, and the last person who tried is no longer with the company.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
