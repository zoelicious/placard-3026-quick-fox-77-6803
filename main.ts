import { writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Dish sponge, 2026: a yellow block with a green scouring pad glued to one side, replaced once it smelled, its corner snipped off to mark it as the clean one.";

const repoRoot = dirname(fileURLToPath(import.meta.url));

const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!rawOutputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const outputDir = isAbsolute(rawOutputDir)
  ? rawOutputDir
  : resolve(repoRoot, rawOutputDir);

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `entry text must be 1-280 characters, got ${ENTRY_TEXT.length}`,
  );
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
