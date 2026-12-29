// Boost X entry: copy POSTS.json into the output directory.
// Node standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must hold a non-empty posts array");
}
for (const post of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an x.com status URL: ${post}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`wrote ${parsed.posts.length} posts to ${join(outDir, "POSTS.json")}`);
