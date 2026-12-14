import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const line: string =
  "Honest update: I said 'nearly done' at standup, finished at 6pm, then spent four hours rewriting the same two paragraphs, picturing you reading them — technically a second review, not a delay.";

function writeEntry(dir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output"): string {
  mkdirSync(dir, { recursive: true });
  const file: string = join(dir, "entry.txt");
  writeFileSync(file, line, "utf8");
  return file;
}

// Offline self-test: node main.ts --test
function runTest(): void {
  if (line.length < 1 || line.length > 280 || line.trim() !== line || /[\r\n]/.test(line)) {
    throw new Error("line must be a single line of 1 to 280 characters");
  }
  const root: string = mkdtempSync(join(tmpdir(), "honest-excuse-"));
  try {
    const file: string = writeEntry(join(root, "nested", "output"));
    const text: string = readFileSync(file, "utf8");
    if (text !== line) {
      throw new Error(`entry.txt mismatch: ${JSON.stringify(text)}`);
    }
    console.log("ok");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

if (process.argv.includes("--test")) {
  runTest();
} else {
  writeEntry();
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ line }));
  } else {
    console.log(line);
  }
}
