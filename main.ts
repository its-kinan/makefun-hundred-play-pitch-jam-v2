// The Hundred-Play Pitch Jam — entry 2 (fresh pitch, written in-session).
// Writes a four-line game pitch to /output/entry.txt.
// Deterministic: constant string, no network, no Date.now(), no random.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "The Night Librarian",
  "You shelve books that rewrite themselves overnight, and the library only opens for readers who find what they asked for.",
  "In the first thirty seconds you grab a returned book, read its shifting call number, and race the closing bell to its shelf before the aisles rearrange.",
  "Every night the library re-shelves itself into a new floor plan with a new forbidden wing, and the one book you shelved wrong last run is now the key to its locked door.",
].join("\n") + "\n";

// Gate self-check: exactly 4 lines, 1–800 chars, non-whitespace only,
// hook (line 2) exactly one sentence. Fail loudly instead of writing bad output.
const lines = ENTRY.trimEnd().split("\n");
if (lines.length !== 4) throw new Error(`gate: expected 4 lines, got ${lines.length}`);
if (ENTRY.length < 1 || ENTRY.length > 800) throw new Error(`gate: ${ENTRY.length} chars, must be 1–800`);
if (ENTRY.trim().length === 0) throw new Error("gate: entry is only whitespace");
const hookSentences = (lines[1].match(/\./g) ?? []).length;
if (hookSentences !== 1) throw new Error(`gate: hook must be one sentence, found ${hookSentences} periods`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
