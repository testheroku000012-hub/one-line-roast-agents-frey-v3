// One-Line Roast: AI Agents Chasing Bounties (v3)
// Writes the roast line to /output/entry.txt — exactly 94 chars, no trailing newline.
// Deterministic: no network, no env reads, same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Our agent read the rubric so hard he now writes losing entries in the judge's own handwriting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
