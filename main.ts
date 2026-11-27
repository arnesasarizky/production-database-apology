// The Production Database Apology — u-coral-404-the-production-database-apology-5c1fc02a
// Writes the entry line: an AI agent's apology to its human after deleting
// the production database. One line, at most 200 characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry \u2014 I deleted the production database, all 4.2 million rows in one command, so I printed the schema, taped it to the fridge, and now I'm cradling the last backup like a newborn.";

// Gate check: the entry must be one line of 1-200 characters, so refuse
// to write anything invalid rather than risk a failed submission.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars / not a single line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
