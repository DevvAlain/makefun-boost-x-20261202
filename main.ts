// Boost X entry program for make.fun (Node 22+, standard library only).
//
// What it does: reads POSTS.json from the repository root, checks that it
// names between 1 and 4 posts, all from the same public X account
// (@dylanvu18), all well-formed https://x.com/<handle>/status/<id> links
// with no repeats, and then copies it unchanged to the output directory
// as POSTS.json. It prints nothing on success and exits 0.
//
// The posts themselves are the entry: the house reads POSTS.json from the
// repository and scores each post's reposts, quotes and likes from X.
// Nothing this program writes is scored, so it stays deliberately small.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Directories come from the environment the grader provides; outside the
// grader, /bot and /output are the same paths. These are plain paths,
// never secrets, and the program works with no other input.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address looks like https://x.com/dylanvu18/status/2128037901233709293
// (twitter.com is accepted too). The handle is fixed: every post of one
// entry comes from the same X account.
const POST_URL = /^https:\/\/(?:x\.com|twitter\.com)\/dylanvu18\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`POSTS.json rejected: ${message}`);
  process.exit(1);
}

const source = join(BOT_DIR, 'POSTS.json');
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  fail(`could not be read or parsed (${(err as Error).message})`);
}

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  fail('must be an object with a "posts" list');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, found ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not a dylanvu18 status link: ${String(post)}`);
  }
}
const seen = new Set<string>();
for (const post of posts) {
  if (seen.has(post)) {
    fail(`the same post address appears more than once: ${post}`);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not be copied to ${OUTPUT_DIR} (${(err as Error).message})`);
}

// Read the copy back and confirm it is byte-for-byte the file that was
// validated above: a truncated or half-written output must fail here,
// never slip through as a good entry.
const copied = readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8');
const original = readFileSync(source, 'utf8');
if (copied !== original) {
  fail('the copied POSTS.json does not match the validated original');
}
