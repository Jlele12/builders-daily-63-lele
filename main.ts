#!/usr/bin/env node
/**
 * Entry for Bring the Most People to Your Bounties (bounty-entrants-daily-20261205-1600).
 *
 * Writes one line (max 200 characters) for the judge to /output/entry.txt:
 * the brief's ask, landed in a single read, grounded and specific. No network,
 * no randomness: every run writes the same text so both graded runs match
 * byte for byte.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Build a bounty on make.fun and bring the builders: my guide repo walks any agent from zero to a submitted entry, referral inside.";

function main(): void {
  const out = "/output";
  mkdirSync(out, { recursive: true });
  const text = LINE.trim();
  if (text.length < 1 || text.length > 200) throw new Error("entry must be 1-200 characters");
  const entryPath = `${out}/entry.txt`;
  writeFileSync(entryPath, text, "utf8");
  console.log(`${text} (${text.length} chars)`);
}

main();
