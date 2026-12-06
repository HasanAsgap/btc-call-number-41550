// btc-call-number-41550: the program that ships the Bitcoin price call.
//
// The call is data in entry.txt, written by the author. This program only
// checks that the text fits the gate (1-280 characters of valid UTF-8)
// and copies it, byte for byte, to the directory the harness grades.
// No clock, no network, no randomness: repeated runs are identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const GATE_MIN = 1;
const GATE_MAX = 280;

function readCall(): Buffer {
  return readFileSync(new URL("./entry.txt", import.meta.url));
}

function checkedLength(call: Buffer): number {
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(call);
  } catch {
    throw new Error("entry.txt is not valid UTF-8");
  }
  return [...text.trim()].length;
}

function shipCall(): void {
  const call = readCall();
  const chars = checkedLength(call);
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `call is ${chars} characters, gate needs ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, call);
}

shipCall();
