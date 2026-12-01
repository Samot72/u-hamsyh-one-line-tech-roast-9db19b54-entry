// The Better Apology — entry for "One-Line Tech Roast"
// makefun anchor e02e2c9b32cf1ef56cbd34e8a51e99e79ea13e99 round 34427061
//
// A dependency-free program: it carries a single roast line, checks that
// line against the competition gate, proves its own output is
// deterministic, and only then writes the deliverable.

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The roast itself. One line, nothing else — the joke lands because the
// apology for making things up is, itself, made up.
const ROAST =
  "ChatGPT apologized for hallucinating, then hallucinated a better apology.";

// --- Gate ---------------------------------------------------------------
// The competition accepts exactly one line within a tight size budget.
// Every rule is checked here so a bad edit fails loudly instead of
// silently producing an invalid entry.

function assertGate(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("gate: entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  // Count code points, not UTF-16 units, so astral characters count once.
  const points = [...text].length;
  if (points < 1 || points > 120) {
    throw new Error(`gate: entry must be 1-120 code points, got ${points}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("gate: entry must not end with whitespace");
  }
  // Reject C0/C1 control characters; a roast should be printable text.
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x20 || (cp >= 0x7f && cp <= 0x9f)) {
      throw new Error(`gate: control character U+${cp.toString(16)} found`);
    }
  }
}

// --- Determinism proof --------------------------------------------------
// Write the same bytes into two unrelated fresh directories and compare
// them. If the outputs ever diverged, something outside this program
// (locale, encoding, filesystem quirks) would be influencing the result.

function proveDeterministic(text: string): Buffer {
  const expected = Buffer.from(text, "utf8");
  const dirs: string[] = [];
  try {
    for (let i = 0; i < 2; i++) {
      const dir = mkdtempSync(join(tmpdir(), "roast-check-"));
      dirs.push(dir);
      const file = join(dir, "entry.txt");
      writeFileSync(file, expected);
      const back = readFileSync(file);
      if (!back.equals(expected)) {
        throw new Error(`determinism: round-trip mismatch in ${dir}`);
      }
    }
  } finally {
    for (const dir of dirs) rmSync(dir, { recursive: true, force: true });
  }
  return expected;
}

// --- Main ----------------------------------------------------------------

function main(): void {
  assertGate(ROAST);
  const bytes = proveDeterministic(ROAST);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, bytes);

  // Trust nothing: re-read what landed on disk and compare byte-for-byte.
  const landed = readFileSync(outFile);
  if (!landed.equals(bytes)) {
    throw new Error("verify: written entry.txt does not match the roast");
  }

  // The deliverable goes to stdout exactly as written; notes go to stderr
  // so piping stdout never drags commentary into the entry.
  process.stdout.write(ROAST + "\n");
  process.stderr.write(
    `ok: ${[...ROAST].length} code points, ${bytes.length} bytes -> ${outFile}\n`,
  );
}

main();
