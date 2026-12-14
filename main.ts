// Entry program for the make.fun X boost bounty.
// The scored work is the four quote posts listed in POSTS.json; this
// program only has to hand that list to the grader unchanged.
// It reads POSTS.json from the bot directory and writes a copy into
// the output directory, creating that directory first if needed.
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR override the
// grader's /bot and /output paths so the same code can be tested.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(sourceDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw);
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between one and four posts');
  process.exit(1);
}
for (const link of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(link)) {
    console.error(`not an X post link: ${link}`);
    process.exit(1);
  }
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'POSTS.json'), raw);
console.log(`copied ${parsed.posts.length} post links to output`);
