// wipe-prod-excuse-entry
// Writes the excuse a developer blurts out the instant the production
// database is gone, as a single line in /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Relax — the replica has a copy. Oh no, replicas copy the deletes too.";

// The gate only accepts 1–140 characters of non-whitespace UTF-8 text,
// so refuse to write anything that would fail it.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars; the gate needs 1–140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length}-char excuse to /output/entry.txt`);
