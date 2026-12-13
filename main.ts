// The character is done carrying the player.
// The narrator is a game character reviewing the person holding
// the controller: someone who respawns into the same lava pit,
// skips every cutscene, rage-quits in the middle of a boss
// fight, and leaves the character standing AFK in the arena.
// The review is one line. This file exists to carry that line
// through the bounty gate (1-199 characters) and into entry.txt.
//
// Built on the Node standard library alone — no network, no
// clock, no randomness — so the output is byte-for-byte the
// same on every run. A line that failed the gate would stop
// the program with an error instead of being submitted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = {
  text: "One star. My player respawns into the same lava pit, skips every cutscene, then rage-quits mid-boss and leaves me AFK in a boss arena. I did the tutorial. He did not.",
  min: 1,
  max: 199,
};

function findProblems(entry) {
  const found = [];
  if (entry.text.trim().length === 0) {
    found.push("the text is empty");
  }
  if (/[\n\r]/.test(entry.text)) {
    found.push("the text must stay on one line");
  }
  if (entry.text.length < entry.min) {
    found.push(`shorter than ${entry.min} characters`);
  }
  if (entry.text.length > entry.max) {
    found.push(`longer than ${entry.max} characters`);
  }
  return found;
}

function main() {
  const bad = findProblems(ENTRY);
  if (bad.length > 0) {
    throw new Error(`entry failed the gate: ${bad.join("; ")}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY.text, "utf8");
}

main();
