#!/usr/bin/env node
// Validates src/lib/data.ts before deploy: unique ids, thumbnails exist, links look right,
// every skill points at a real project, and the résumé file is in place.
// Exit code 1 on errors (CI fails); warnings don't fail the build.

import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PROFILE, PROJECTS, SKILLS, EXPERIENCE } from "../src/lib/data.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p: string) => join(root, "public", p.replace(/^\//, ""));
const errors: string[] = [];
const warnings: string[] = [];
const isUrl = (s: string) => /^https?:\/\/[^\s]+$/.test(s);
const STATUSES = ["live", "complete", "in-progress", "planned"];

const ids = new Set<string>();
for (const p of PROJECTS) {
  const where = `project "${p.id}"`;
  if (!/^[a-z0-9-]+$/.test(p.id)) errors.push(`${where}: id must be lowercase letters, numbers and dashes`);
  if (ids.has(p.id)) errors.push(`${where}: duplicate id`);
  ids.add(p.id);
  for (const k of ["name", "tagline", "category", "summary", "thumbnail"] as const) if (!p[k]) errors.push(`${where}: missing ${k}`);
  if (!STATUSES.includes(p.status)) errors.push(`${where}: status must be one of ${STATUSES.join(", ")}`);
  if (p.thumbnail && !isUrl(p.thumbnail) && !existsSync(pub(p.thumbnail))) errors.push(`${where}: thumbnail not found at ${p.thumbnail}`);
  if (!Array.isArray(p.stack) || !p.stack.length) errors.push(`${where}: stack must list at least one technology`);
  for (const [k, v] of Object.entries(p.links || {})) {
    if (v && !isUrl(v) && !existsSync(pub(v))) errors.push(`${where}: links.${k} is not a URL or a file in the repo: ${v}`);
  }
  if (p.status === "live" && !p.links.demo && p.id !== "portfolio") warnings.push(`${where}: status is "live" but there's no demo link`);
}

for (const g of SKILLS) for (const s of g.items) for (const id of s.projects) {
  if (!ids.has(id)) errors.push(`skill "${s.name}": unknown project id "${id}"`);
}
for (const e of EXPERIENCE) if (!e.role || !e.org || !e.period) errors.push(`experience entry missing role/org/period: ${JSON.stringify(e).slice(0, 80)}`);
for (const k of ["github", "linkedin"] as const) if (!isUrl(PROFILE[k])) errors.push(`PROFILE.${k} must be a full https URL`);
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(PROFILE.email)) errors.push("PROFILE.email looks invalid");
if (!existsSync(pub(PROFILE.resume))) warnings.push(`résumé PDF missing at ${PROFILE.resume}. Résumé buttons will 404 until you add it.`);

for (const w of warnings) console.log(`⚠  ${w}`);
for (const e of errors) console.log(`✗  ${e}`);
console.log(errors.length ? `\n${errors.length} error(s).` : `✓ data.ts is valid (${PROJECTS.length} projects, ${SKILLS.reduce((n, g) => n + g.items.length, 0)} skills).`);
process.exit(errors.length ? 1 : 0);
