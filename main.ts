import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fictional Christmas gift tag, 120 characters or fewer.
const entry =
  "To: Dad. From: the tree. You watered me, dragged me indoors, and dressed me in lights. This sock is revenge.";

if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`Entry must be one line of 1-120 characters; got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(entry);
console.log(`Characters: ${entry.length} of 120`);
