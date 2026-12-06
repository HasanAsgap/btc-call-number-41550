// Call the Bitcoin Number — make.fun entry.
//
// Writes one committed Bitcoin price call to /output/entry.txt: a single
// exact price plus one sentence of causal reasoning. Pure standard
// library, fully deterministic, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin trades at $41,550 at 00:00 UTC on 8 December 2026: the relief bounce off the $41,334 flush low fails under the $44,810 high, and thin weekend books let sellers reload and push price back toward the low.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function fail(message: string): never {
  throw new Error(message);
}

function validateCall(call: string): void {
  const length = [...call].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    fail(`call is ${length} characters, gate needs ${MIN_LENGTH}-${MAX_LENGTH}`);
  }
  if (call !== call.trim() || call.includes("\n")) {
    fail("call must be a single line with no surrounding whitespace");
  }
  const terminators = (call.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !call.endsWith(".")) {
    fail("call must be exactly one sentence");
  }
}

function writeCall(): void {
  validateCall(CALL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

writeCall();
