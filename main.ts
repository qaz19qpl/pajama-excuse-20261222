import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, human, and legally binding (in my head, at least).
const excuse =
  "My jeans filed a restraining order after the holiday buffet, so legally I'm in flannel custody until they calm down.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse must not be empty or all whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${text.length}`);
  }
}

function main(): void {
  validate(excuse);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, excuse + "\n", "utf8");

  // Read back and verify exactly what landed on disk.
  const written = readFileSync(target, "utf8");
  if (written !== excuse + "\n") {
    throw new Error("read-back mismatch: entry.txt does not match the excuse");
  }
  const lines = written.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) {
    throw new Error(`entry.txt must contain exactly one line, got ${lines.length}`);
  }
  validate(lines[0]);
  console.log(`wrote ${excuse.length} characters to ${target}`);
}

main();
