import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My dog ate the deadline, the printer jammed, and my cat emailed my boss an apology signed with a paw print. Now I'm CEO.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
