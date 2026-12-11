// Funniest One-Line Excuse for Being Late (make.fun).
//
// This program writes one excuse to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The excuse is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the excuse would fail the gate (empty, or over 200 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: skip the obvious traffic / alarm / cat routes and go for a
// culprit nobody expects. A goose stealing a shoe is absurd enough to
// laugh at, and "negotiating its return like a hostage situation" turns
// the lateness into a story worth retelling.
const SENTENCE =
    'A goose stole my shoe, and I spent twenty minutes negotiating its return like a hostage situation.';

const MAX_CHARS = 200;

// The bounty judges one line: a newline inside the sentence would split
// the excuse in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'one-line-excuse: the excuse must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'one-line-excuse: the excuse is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// excuse above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'one-line-excuse: read-back mismatch: entry.txt does not match the excuse\n',
    );
    process.exit(1);
}
process.stdout.write(
    'one-line-excuse: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
