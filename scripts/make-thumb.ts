#!/usr/bin/env node
// Generate a space-themed SVG thumbnail for a project.
//
//   npm run thumb -- <id> "<Title>" "<Subtitle>" "Tech1,Tech2,Tech3" [hue]
//   npm run thumb -- --all      (regenerate thumbnails for every project in src/lib/data.ts
//                                           whose thumbnail path ends in .svg)
//
// Prefer a real screenshot when you have one: save it as public/assets/projects/<id>.png
// (1600×900 looks sharp) and point `thumbnail` in src/lib/data.ts at it.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ENT: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const esc = (s: unknown): string => String(s).replace(/[&<>"']/g, (c) => ENT[c]);

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let cur = "";
  for (const w of String(text).split(/\s+/)) {
    if ((cur + " " + w).trim().length > max) { lines.push(cur); cur = w; }
    else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function rand(seed: string): () => number {
  let s = 0;
  for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function thumbSVG({ id, title, subtitle, stack = [], hue }: { id: string; title: string; subtitle: string; stack?: string[]; hue?: number }): string {
  const r = rand(id);
  const h = hue ?? 190 + Math.floor(r() * 50);
  const a = `hsl(${h} 90% 60%)`;
  const b = `hsl(${(h + 70) % 360} 85% 62%)`;
  const nodes = Array.from({ length: 9 }, (_, k) => ({ x: (k % 3) * 110 - 110 + (r() - 0.5) * 40, y: Math.floor(k / 3) * 70 + (r() - 0.5) * 30 }));
  const graph = nodes.flatMap((n, k) => nodes.slice(k + 1).filter(() => r() < 0.35).map((m) => `<line x1="${n.x.toFixed(0)}" y1="${n.y.toFixed(0)}" x2="${m.x.toFixed(0)}" y2="${m.y.toFixed(0)}"/>`)).join("")
    + nodes.map((n, k) => `<circle cx="${n.x.toFixed(0)}" cy="${n.y.toFixed(0)}" r="${k % 4 === 0 ? 9 : 6}" fill="${k % 4 === 0 ? a : "#0f1115"}" stroke-opacity="1"/>`).join("");
  const stars = Array.from({ length: 40 }, () => {
    const x = (r() * 1600).toFixed(0), y = (r() * 900).toFixed(0), rad = (r() * 1.6 + 0.3).toFixed(2), o = (r() * 0.7 + 0.2).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff" opacity="${o}"/>`;
  }).join("");
  const bars = Array.from({ length: 7 }, (_, i) => {
    const w = 120 + Math.floor(r() * 300);
    return `<rect x="1000" y="${300 + i * 38}" width="${w}" height="12" rx="6" fill="${i % 3 ? "#ffffff" : a}" opacity="${i % 3 ? 0.14 : 0.7}"/>`;
  }).join("");
  const chips = stack.slice(0, 4).map((t) => {
    const w = 30 + t.length * 17;
    return { t, w };
  });
  let cx = 110;
  const chipSvg = chips.map(({ t, w }) => {
    const s = `<g transform="translate(${cx} 700)"><rect width="${w}" height="54" rx="27" fill="#0f1115" stroke="${a}" stroke-opacity=".5"/><text x="${w / 2}" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" fill="#cfeaff">${esc(t)}</text></g>`;
    cx += w + 16;
    return s;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" aria-label="${esc(title)}">
  <defs>
    <radialGradient id="neb1" cx="80%" cy="20%" r="60%"><stop offset="0" stop-color="${b}" stop-opacity=".22"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
    <radialGradient id="neb2" cx="10%" cy="90%" r="60%"><stop offset="0" stop-color="${a}" stop-opacity=".16"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
    <radialGradient id="planet" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".25" stop-color="${a}"/><stop offset=".7" stop-color="${b}"/><stop offset="1" stop-color="#0b1030"/></radialGradient>
    <linearGradient id="txt" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${a}"/></linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="1600" height="900" fill="#07080a"/>
  <rect width="1600" height="900" fill="url(#grid)"/>
  <rect width="1600" height="900" fill="url(#neb1)"/>
  <rect width="1600" height="900" fill="url(#neb2)"/>
  ${stars}
  <g transform="translate(1240 160)" fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="2">
    ${graph}
  </g>
  <g><rect x="980" y="270" width="520" height="320" rx="22" fill="#0f1115" fill-opacity=".85" stroke="#ffffff" stroke-opacity=".12"/>
    <circle cx="1010" cy="290" r="7" fill="#ff5f57"/><circle cx="1034" cy="290" r="7" fill="#febc2e"/><circle cx="1058" cy="290" r="7" fill="#28c840"/>${bars}</g>
  <text x="110" y="200" font-family="JetBrains Mono, monospace" font-size="28" fill="${a}" letter-spacing="6">// ${esc(id.toUpperCase())}</text>
  <text x="110" y="330" font-family="Space Grotesk, Inter, Arial, sans-serif" font-size="${Math.min(104, Math.floor(1500 / title.length))}" font-weight="700" fill="url(#txt)">${esc(title)}</text>
  ${wrap(subtitle, 38).slice(0, 3).map((line, i) => `<text x="110" y="${420 + i * 52}" font-family="Inter, Arial, sans-serif" font-size="38" fill="#c7d2f0">${esc(line)}</text>`).join("")}
  ${chipSvg}
</svg>`;
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--all") {
    const { PROJECTS } = await import("../src/lib/data.ts");
    for (const p of PROJECTS) {
      if (!p.thumbnail.endsWith(".svg")) continue;
      const out = join(root, "public", p.thumbnail);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, thumbSVG({ id: p.id, title: p.name.replace(/\s*\(.*\)$/, ""), subtitle: p.tagline, stack: p.stack }));
      console.log("wrote", p.thumbnail);
    }
    return;
  }
  const [id, title, subtitle = "", stack = "", hue] = args;
  if (!id || !title) {
    console.error('usage: npm run thumb -- <id> "<Title>" "<Subtitle>" "Tech1,Tech2" [hue 0-360]');
    process.exit(1);
  }
  const out = join(root, "public/assets/projects", `${id}.svg`);
  writeFileSync(out, thumbSVG({ id, title, subtitle, stack: stack.split(",").map((s) => s.trim()).filter(Boolean), hue: hue ? Number(hue) : undefined }));
  console.log("wrote", out, `→ set thumbnail: "/assets/projects/${id}.svg" in src/lib/data.ts`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
