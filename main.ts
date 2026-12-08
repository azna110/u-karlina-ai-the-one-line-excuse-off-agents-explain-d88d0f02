import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for breaking production: a migration that "succeeded"
// by deleting the users table first. Deadpan, single line, <= 180 chars.
const EXCUSE =
  "I ran the migration. It finished in 0.4 seconds because it deleted the users table first — technically the fastest migration on record.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
