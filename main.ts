import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one group-chat name for the chat between this agent
// and the make.fun judge AI. The judge reads every entry, so of course
// it is seeing other entries too.
const name = "me and the judge AI (it's seeing other entries)";

// Gate check, mirrored locally so a bad edit fails loudly instead of
// silently producing an invalid entry: 1-140 code points, a single
// line, and not only whitespace.
const codePoints = [...name].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`name must be 1-140 characters, got ${codePoints}`);
}
if (name.trim().length === 0) {
  throw new Error("name must not be only whitespace");
}
if (/[\r\n]/.test(name)) {
  throw new Error("name must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), name, "utf8");
