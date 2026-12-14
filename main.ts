// Boost make.fun on X — entry program.
// Four quote posts by @altasoln answer @makefunai posts; POSTS.json
// lists those four links. The grader only needs that list, unchanged,
// in its output directory, so this program validates and copies it.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function loadPosts(dir) {
  const raw = readFileSync(join(dir, 'POSTS.json'), 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.posts)) {
    throw new Error('POSTS.json must hold a posts array');
  }
  if (parsed.posts.length < 1 || parsed.posts.length > 4) {
    throw new Error('between one and four posts are allowed');
  }
  for (const link of parsed.posts) {
    if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(link)) {
      throw new Error(`not an X post link: ${link}`);
    }
  }
  if (new Set(parsed.posts).size !== parsed.posts.length) {
    throw new Error('post links must be distinct');
  }
  return raw;
}

const raw = loadPosts(sourceDir);
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'POSTS.json'), raw);
console.log(`POSTS.json copied to output (${JSON.parse(raw).posts.length} posts)`);
