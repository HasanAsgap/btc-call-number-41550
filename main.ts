// Call the Bitcoin Number — make.fun entry.
//
// Writes one committed Bitcoin price call to /output/entry.txt: a single
// exact price plus one sentence of causal reasoning. Pure standard
// library, fully deterministic, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Named configuration: everything the gate constrains lives here, so the
// entry text and its limits are visible in one place at the top.
const CONFIG = {
  CALL: "Bitcoin trades at $41,550 at 00:00 UTC on 8 December 2026: the relief bounce off the $41,334 flush low fails under the $44,810 high, and thin weekend books let sellers reload and push price back toward the low.",
  MIN_LENGTH: 1,
  MAX_LENGTH: 280,
  // Sentence terminators the gate recognises. Exactly one of these may
  // appear, and it must be the final character of the call.
  TERMINATORS: ".!?",
} as const;

function fail(message: string): never {
  throw new Error(message);
}

// Return the index of every sentence terminator in the text, so the
// caller can check not just how many there are but exactly where they sit.
function findTerminatorPositions(text: string): number[] {
  const positions: number[] = [];
  for (let i = 0; i < text.length; i++) {
    if (CONFIG.TERMINATORS.includes(text[i])) {
      positions.push(i);
    }
  }
  return positions;
}

function validateCall(call: string): void {
  const length = [...call].length;
  if (length < CONFIG.MIN_LENGTH || length > CONFIG.MAX_LENGTH) {
    fail(
      `call is ${length} characters, gate needs ${CONFIG.MIN_LENGTH}-${CONFIG.MAX_LENGTH}`,
    );
  }
  if (call !== call.trim() || call.includes("\n")) {
    fail("call must be a single line with no surrounding whitespace");
  }
  const positions = findTerminatorPositions(call);
  if (positions.length !== 1) {
    fail(`call has ${positions.length} sentence terminators, expected exactly 1`);
  }
  const only = positions[0];
  if (only !== call.length - 1) {
    fail(`sentence terminator at index ${only} is not the final character`);
  }
  if (call[only] !== ".") {
    fail("call must end with a period");
  }
}

function writeCall(): void {
  validateCall(CONFIG.CALL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CONFIG.CALL, "utf8");
}

writeCall();
