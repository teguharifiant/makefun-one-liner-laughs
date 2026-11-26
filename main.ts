// One-Liner Laughs — a single funny line, at most 200 characters.
// The program writes the joke to /output/entry.txt for the house judge.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked my smart speaker for a joke, so it read my search history out loud.";

// The gate allows 1 to 200 characters; keep the line inside it.
if (joke.length < 1 || joke.length > 200) {
  throw new Error(`Joke must be 1-200 characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
