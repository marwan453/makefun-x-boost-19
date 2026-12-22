// X-boost entry for boost-x-daily-20261222-2000.
// Validates POSTS.json next to this program and copies it to the output
// directory so the grader can read the four post URLs this entry names.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = readFileSync(postsPath);
const data = JSON.parse(raw.toString("utf8"));

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must contain a posts array");
}
if (data.posts.length !== 4) {
  throw new Error(`expected exactly 4 posts, found ${data.posts.length}`);
}

const pattern = /^https:\/\/x\.com\/bangdemarwan12\/status\/(\d+)$/;
const seenIds = new Set();
for (const url of data.posts) {
  const match = typeof url === "string" ? url.match(pattern) : null;
  if (!match) {
    throw new Error(`post URL does not match the expected account: ${url}`);
  }
  if (seenIds.has(match[1])) {
    throw new Error(`duplicate post id in POSTS.json: ${match[1]}`);
  }
  seenIds.add(match[1]);
}

const requested = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
let outDir = requested;
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(here, "out");
  mkdirSync(outDir, { recursive: true });
}

const outPath = join(outDir, "POSTS.json");
writeFileSync(outPath, raw);

// Read the copy back and require it to be byte-for-byte identical, so a
// truncated or re-encoded write can never pass silently.
const copied = readFileSync(outPath);
if (!copied.equals(raw)) {
  throw new Error("copied POSTS.json differs from the source bytes");
}
console.log(`wrote ${data.posts.length} posts to ${outPath}`);
