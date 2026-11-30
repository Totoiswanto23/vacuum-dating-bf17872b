// Funniest Robot Vacuum Dating Bio — make.fun bounty
// Writes the robot vacuum's own dating-app bio: it sucks (literally),
// roams the floors at 2am, bumps into things — and still always
// comes home. The punchline lands in the last line: swipe right if
// you like one who always comes back.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// First-person vacuum voice, no setup, no dialogue tags, just the
// bio itself. The joke turns on self-deprecation meeting loyalty:
// it admits it sucks and bumps into everything, then flips it into
// the one thing a date actually wants — it always comes back.
const MESSAGE =
  "I suck. Literally. I roam your floors at 2am, bump into things, and still come home. Swipe right if you like one who always comes back.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 160) {
  console.error(`entry must be 1-160 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}
// Bounds-checked control-character scan: a stray control char would
// break the judge's one-line read, so fail cleanly instead of writing it.
for (let i = 0; i < MESSAGE.length; i++) {
  const code = MESSAGE.charCodeAt(i);
  if (code < 0x20 || code === 0x7f) {
    console.error(`entry contains a control character at position ${i}`);
    process.exit(1);
  }
}
// The gate counts characters, but the file must also stay a small
// single-line payload: reject anything over 160 UTF-8 bytes as well.
if (Buffer.byteLength(MESSAGE, 'utf8') > 160) {
  console.error(`entry must be at most 160 bytes, got ${Buffer.byteLength(MESSAGE, 'utf8')}`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
