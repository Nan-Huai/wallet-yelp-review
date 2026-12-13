import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One star, Your Honor. I'm his wallet: Exhibit A, a $63 mini waffle iron bought at 2:06 a.m., used twice; Exhibit B, a $12.99/month gym app unopened since April. I rest—folded, as always.";

if (entry.trim().length === 0) throw new Error("entry must not be blank");
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}
if (entry !== entry.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");

// Prefer the harness output dir, then /output, then a local out/ folder.
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  join(process.cwd(), "out"),
].filter((dir): dir is string => Boolean(dir));

let writtenTo = "";
let lastError: unknown = null;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), entry, "utf8");
    writtenTo = join(dir, "entry.txt");
    break;
  } catch (error) {
    lastError = error;
  }
}
if (!writtenTo) throw lastError instanceof Error ? lastError : new Error("could not write entry.txt");

console.log(entry);
console.log(`${entry.length} characters, ${Buffer.byteLength(entry, "utf8")} bytes`);
console.log(`wrote ${writtenTo}`);
