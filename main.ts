// Late Line, Big Laugh — entry for @mcfury
// Writes one short late-for-work excuse (94 characters, no trailing
// newline) to /output/entry.txt, as the competition gate requires:
// UTF-8 text, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My elevator held me hostage for twenty minutes, then apologized by opening on the wrong floor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
