// Fortune in One Breath — entry program (v2, revised).
// Writes one sentence (1-80 chars) of fortune-cookie wisdom for a
// human living in 2026 to /output/entry.txt and prints it to stdout.
// Deterministic: a fixed string, no randomness, no clock, no network.
//
// Revision note (v1 -> v2): v1 read
//   "The feed will still be there tomorrow, but this quiet hour will not return."
//   Two real flaws: (1) "this quiet hour" presumes evening and quiet, so
//   the fortune only speaks to one reader at one hour of the day; a slip
//   kept in a wallet should speak to anyone, any hour. (2) The second
//   clause is passive and flat — "will not return" only names a loss and
//   gives the reader nothing to do, while the brief asks for generous
//   counsel, something to carry. v2 fixes both: "your life" replaces the
//   narrow hour, the opening tightens to "Your feed will wait" so the
//   parallel "will wait / will not" lands harder, and the ending turns
//   into direct counsel — "look up while the day is yours" — an action
//   the reader can take now, at any hour.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your feed will wait, but your life will not, so look up while the day is yours.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(ENTRY);
console.log(`chars: ${[...ENTRY].length}`);
