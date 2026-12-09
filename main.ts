// Your Cat's One-Line Review of Your Life Choices
// A program that writes one line — the review a cat would write about
// its human's life choices — to <output dir>/entry.txt.
// Node standard library only, no dependencies, fully deterministic.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1 — Decide where the graded output lives.
// The grader sets MAKEFUN_OUTPUT_DIR (its sandbox mounts /output there);
// locally we fall back to an ./output folder next to the working directory.
const outDir: string =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 2 — The entry line itself, in the cat's own voice.
// The joke: the human's whole career exists, from the cat's point of view,
// to fund the warm laptop the cat sleeps on — and the human still complains
// about the one thing the laptop is actually for.
const LINE: string =
  "Two stars. My human works all day to afford the warm laptop I sleep on, then has the nerve to complain I never let him use it.";

// Step 3 — Enforce the gate before writing anything.
// The sealed scorer accepts UTF-8 text of 1 to 199 characters, not only
// whitespace, so refuse to write a line that would fail it.
const length: number = [...LINE].length;
if (length < 1 || length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${length} characters, outside the 1-199 range`);
}

// Step 4 — Prepare the output directory without deleting it.
// The sandbox mounts the output directory read-only for its parent, so we
// never remove the directory itself — only clear whatever is inside it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 5 — Write the entry and make it readable.
// No trailing newline: the file holds exactly the judged line, nothing else.
const target: string = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);

// Step 6 — Confirm what was written, so the run log shows the result.
// The output is byte-identical on every run: same line, same directory,
// same permissions, so the grader's two runs agree.
console.log(`wrote ${length} characters to ${target}`);
console.log(LINE);
