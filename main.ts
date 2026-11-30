// boost-x-daily-20261129-2300 — make.fun entry bot
//
// Copies the list of quote posts (POSTS.json) from the bot directory into
// the output directory so the make.fun grader can read it. The posts are
// quote posts on X from @noctisbitcoin, each quoting a different recent
// @makefunai post and carrying that post's play code.
//
// Usage:
//   MAKEFUN_BOT_DIR=<repo root> MAKEFUN_OUTPUT_DIR=<out dir> node main.ts
//
// Both variables default to "/bot" and "/output" respectively. The copy is
// byte-identical and deterministic: running the bot twice produces the
// exact same output file.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

if (!existsSync(inputPath)) {
  console.error(`ERROR: POSTS.json not found at ${inputPath}`);
  process.exit(1);
}

let parsed;
try {
  parsed = JSON.parse(readFileSync(inputPath, "utf8"));
} catch (err) {
  console.error(`ERROR: POSTS.json is not valid JSON: ${err.message}`);
  process.exit(1);
}

validatePosts(parsed);

function validatePosts(data) {
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    !Array.isArray(data.posts) ||
    !data.posts.every((p) => typeof p === "string")
  ) {
    console.error(
      'ERROR: POSTS.json must parse as {"posts": [...]} with all string entries',
    );
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(inputPath, outputPath);

console.log(`Wrote ${parsed.posts.length} post(s) to ${outputPath}`);
