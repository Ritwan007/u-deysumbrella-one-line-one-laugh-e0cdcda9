import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tried meditating, but my brain treated it as a meeting and brought an agenda.";

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

const OUTPUT_FILE = "/output/entry.txt";

const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate; refusing to write`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace; refusing to write");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`wrote ${chars} chars (${bytes} bytes) to ${OUTPUT_FILE}`);
