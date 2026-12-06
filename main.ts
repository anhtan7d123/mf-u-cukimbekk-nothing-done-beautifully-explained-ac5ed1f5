import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Yesterday I moved my ticket to Blocked, spent four hours chasing the blocker, and realized it was my own PR from last sprint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${ENTRY}\n`, "utf8");
