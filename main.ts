// Call the Bitcoin number — entry runner.
//
// The graded call lives in entry.txt beside this file. This program does
// no fetching, no randomness and no clock reads: it only validates the
// text the author wrote and copies it byte-for-byte to the harness
// output directory, so every run produces the identical artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The gate requires UTF-8 text, so decode strictly: a file with invalid
// UTF-8 bytes must fail loudly instead of silently reaching the judge
// with replacement characters in place of the author's call.
const decoder = new TextDecoder("utf-8", { fatal: true });

function loadCall(): Buffer {
  const folder = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(folder, "entry.txt"));
}

function main(): void {
  const call = loadCall();
  const length = decoder.decode(call).trim().length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry.txt holds ${length} characters; the gate accepts ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  // The harness sets MAKEFUN_OUTPUT_DIR; outside it the program writes
  // to /output, the path the gate reads.
  const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "entry.txt"), call);
}

main();
