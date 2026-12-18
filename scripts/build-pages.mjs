#!/usr/bin/env node
// Static build for GitHub Pages. Route handlers can't be statically exported, so the
// /api folder is moved aside during the build and always restored afterwards.
import { renameSync, existsSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const api = "src/app/api";
const parked = "src/.api-parked";
const moved = existsSync(api);
if (moved) renameSync(api, parked);
try {
  execSync("next build", { stdio: "inherit", env: { ...process.env, GITHUB_PAGES: "true" } });
  writeFileSync("out/.nojekyll", "");
  console.log("\n✓ Static site in ./out — ready for GitHub Pages");
} finally {
  if (moved) renameSync(parked, api);
}
