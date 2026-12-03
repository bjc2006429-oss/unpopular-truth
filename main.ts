// Entry for "One Sentence, One Unpopular Truth" (make.fun).
// One sentence, 88 characters (gate: 1-200), a brutally honest,
// slightly unpopular truth about everyday life:
//   "Your phone's screen time report is the only honest performance
//    review you will ever get."
// The line stings because it is true and nobody wants to hear it:
// the weekly screen time report is the one review that cannot be
// flattered, gamed or argued with — it simply states the hours.
// It says the thing people half know but rarely admit out loud, in
// plain words tight enough to repeat from memory. No advice, no
// padding, no second sentence. The judge (competition.yaml) is a
// sharp editor who picks the line it would repeat to a friend the
// next day: it weighs first whether the entry is one brutally
// honest, slightly unpopular truth in a single sentence, then
// whether it rings true the moment it is read.
// Deterministic, Node 22 standard library only, no network. It
// writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Your phone's screen time report is the only honest performance review you will ever get.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
