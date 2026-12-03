// main.ts — writes the entry text to /output/entry.txt (Node 22, stdlib only).
//
// The entry is the roast in entry.txt. This program reads it and writes
// it to the output file the grader checks. The gate requires /output/entry.txt
// to be UTF-8 text of 1 to 200 characters, not only white space.
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(join(here, 'entry.txt'), 'utf8');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text);
