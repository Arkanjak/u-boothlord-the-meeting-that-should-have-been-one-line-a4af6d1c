import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string = "Twelve people spent thirty minutes producing no decision, only a follow-up meeting to discuss why there was no decision.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line, "utf8");
  } catch {
    const dir = join(import.meta.dirname, "output");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line, "utf8");
  }
}

writeEntry();
