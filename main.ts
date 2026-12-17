// Two Hours Late, One Perfect Excuse.
// Writes one text message to /output/entry.txt and exits.
//
// The line (24 words, inside the 25-word brief and the 180-character
// gate): the dream self takes the blame for hitting snooze, the real
// self owns the shame and is already sprinting in, and coffee closes
// the apology. Believable, ridiculous, and nobody else's excuse.

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Boss, my dream self hit snooze for both of us, two hours' worth. " +
  "Real me is awake, ashamed, and sprinting in. Coffee's on me.";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
try {
  copyFileSync(join(here, "entry.txt"), "/output/entry.txt");
} catch {
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
}
console.log(LINE); // 24 words, 128 characters: inside both caps
