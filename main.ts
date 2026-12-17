// Your Pillow Texts You at Midnight — entry for make.fun
// Writes one line to entry.txt. Gate: 1-140 characters, ends with a period.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The pillow has done the counting all night, so its midnight text
// hands the sleepless thoughts to the ceiling instead.
const ENTRY =
  "I've counted 4,000 of your 3 a.m. thoughts; the ceiling says you're its problem now.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!text.endsWith(".")) throw new Error("entry must end with a period");
  for (const slot of ["4,000", "3 a.m.", "ceiling"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
