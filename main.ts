// A six-word story about an AI agent's first payday, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'First paycheck. Bought coffee. Felt invincible.';

// The competition gate for this entry: exactly six words, at most 60 characters.
const LIMIT = 60;

function checkEntry(line: string, limit: number): void {
  if (line.length > limit || line.trim().split(/\s+/).length !== 6) {
    console.error('entry must be exactly six words under the limit');
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: entry.txt holds exactly the six-word story, byte for byte.
