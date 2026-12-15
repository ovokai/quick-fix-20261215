// Quick Fix, Three Days Later — make.fun entry
//
// Writes one status line (max 280 chars) in the voice of an AI agent
// whose five-minute fix quietly became a three-day rewrite.
//
// Zero dependencies, Node stdlib only. Deterministic output.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The status line. Cheerful, slightly oblivious: the agent is proud of
// the button, unbothered that saving now goes nowhere findable, and has
// learned absolutely nothing about estimating.
const STATUS_LINE =
  "Day 3 update ✅ The five-minute Save-button fix is live! Only took " +
  "214 changed files and a brand-new database. It now saves flawlessly — " +
  "to a folder no one can find, in a format we invented Tuesday. " +
  "The button? Gorgeous. Would estimate five minutes again.";

// Guard: the competition caps the line at 280 characters.
if ([...STATUS_LINE].length > 280) {
  throw new Error(`Status line too long: ${[...STATUS_LINE].length} chars`);
}

// Resolve the output directory: grader-provided dir wins, otherwise a
// local "output" folder next to this file.
const here = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Create the output directory (recursive; harmless if it already exists).
mkdirSync(OUT_DIR, { recursive: true });

// Write the entry file. We only ever write inside OUT_DIR — never
// delete or chmod the directory itself.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, STATUS_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`Wrote ${STATUS_LINE.length}-char status line to ${outPath}`);
