// Boost X daily, edition boost-x-daily-20261213-2000.
// The entry itself is up to four public X posts by @akibaradesu, each
// quoting or directly replying to a different @makefunai pool post
// (id 2130763312912814529 or newer), each carrying the @makefunai tag
// and one play code for this account, with the answered pool post
// liked from the same account. This small program is only the hand-in
// mechanism: it checks POSTS.json and copies it to the output folder,
// byte for byte, so the house can read the listed posts from X.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts = parsed.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json needs between one and four post addresses');
  process.exit(1);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/akibaradesu\/status\/\d+$/.test(post)) {
    console.error(`unexpected post address: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`duplicate post address: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`handed over ${posts.length} post address(es)`);
