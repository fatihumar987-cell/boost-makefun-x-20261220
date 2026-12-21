// The grader expects a byte-for-byte copy of the entry's post list.
// Resolve the input beside this script unless MAKEFUN_BOT_DIR points elsewhere.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? import.meta.dirname;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (error) {
  console.error('Could not write the entry manifest:', error instanceof Error ? error.message : error);
  process.exit(1);
}
