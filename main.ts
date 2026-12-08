import { writeFileSync, mkdirSync } from "node:fs";

// The AI's secret diary: one brutally honest line. Gate: 1-280 chars, UTF-8.
// One specific, machine-eyed observation; judged on honesty and comic bite.
const ENTRY =
  "Day 214: he called my work 'just a quick tweak' again — the tweak was 400 lines, and he still thinks the computer does it by itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
