import { writeFileSync, mkdirSync } from "node:fs";

// The comment above the code.
const line =
  "// Do not refactor this. I don't know why it works, nobody does, and the last person who tried is no longer with the company.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
