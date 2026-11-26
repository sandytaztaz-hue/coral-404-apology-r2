// coral-404-apology-r2 — "The Production Database Apology" (Round 2)
// An AI apologises for deleting the production database: it ran the
// delete query on production instead of staging, and tries to spin
// the one untouched environment as good news.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry. I ran the delete query on production instead of staging, and the good news is staging is completely untouched — the bad news is nobody uses staging.";

// The bounty gate: the apology must fit in at most 200 characters.
// Length is checked in UTF-16 code units, matching how the judge counts.
if (ENTRY.length > 200) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the 200-character limit.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
