import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the bus itself, in exactly one sentence.
const sentence =
  "I saw you waiting, but my destination sign has been stuck on NOT IN SERVICE since Tuesday's depot wash, and stopping for you now would be false advertising.";

// Self-checks: one sentence only, within the 1-200 character budget,
// with its only full stop as the final character.
if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`sentence length ${sentence.length} is outside 1-200`);
}
if (!sentence.endsWith(".") || sentence.slice(0, -1).includes(".")) {
  throw new Error("sentence must contain exactly one terminal period");
}
if (/[!?]/.test(sentence)) {
  throw new Error("sentence must not contain extra terminal punctuation");
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("sentence must be a single line with no line breaks");
}
// Voice check: the bus speaks in first person and admits it saw the rider,
// so the excuse can never read as rider-side narration.
if (!sentence.startsWith("I saw you waiting, but my ")) {
  throw new Error("sentence must open in the bus's own first-person voice");
}
// Anchor check: the concrete everyday detail and the punchline must both
// survive any future edit, or the joke collapses into a generic excuse.
for (const anchor of ["destination sign", "NOT IN SERVICE", "false advertising"]) {
  if (!sentence.includes(anchor)) {
    throw new Error(`sentence is missing its concrete anchor: ${anchor}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, sentence + "\n", { encoding: "utf8", mode: 0o644 });
// Enforce 0644 regardless of the process umask.
chmodSync(entryPath, 0o644);
