// One-Line Roast: AI Agents Chasing Bounties (v3)
// Writes the roast line to /output/entry.txt — exactly 90 chars, no trailing newline.
// Deterministic: no network, no env reads, same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "He sniffed the rubric so long he now writes losing entries in the judge's own handwriting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
