"use client";
// An editor window that types out a typed profile of Salman, with syntax colours,
// line numbers and a status bar — the hero's "proof I write code" moment.
import { useEffect, useState } from "react";
import { PROFILE, PROJECTS, allSkills } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion";

const tests = PROJECTS.reduce((s, p) => s + (p.tests || 0), 0);
const shipped = PROJECTS.filter((p) => p.status === "complete" || p.status === "live").length;

const CODE = `import type { Engineer } from "@/types";

export const salman: Engineer = {
  name: "${PROFILE.name}",
  role: "Software Engineer",
  focus: ["backend", "full-stack", "ai"],
  stack: ["TypeScript", "Python", "FastAPI", "Next.js"],
  graduates: "${PROFILE.graduation}",
  shipped: ${shipped},
  tests: ${tests},
  skills: ${allSkills().length},
  openToWork: true,
};`;

const KW = /\b(import|type|from|export|const|true|false)\b/g;

function highlight(line: string): string {
  const esc = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .replace(/("[^"]*"?)/g, '<span class="tk-str">$1</span>')
    .replace(/\b(\d+)\b(?![^<]*>)/g, '<span class="tk-num">$1</span>')
    .replace(KW, '<span class="tk-kw">$1</span>')
    .replace(/\b(Engineer|salman)\b(?![^<]*>)/g, '<span class="tk-type">$1</span>')
    .replace(/^(\s+)(\w+)(:)/, '$1<span class="tk-prop">$2</span>$3');
}

export default function CodeWindow() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) { setN(CODE.length); return; }
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setN(Math.min(i, CODE.length));
      if (i >= CODE.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, []);

  const typed = CODE.slice(0, n);
  const lines = typed.split("\n");
  const done = n >= CODE.length;

  return (
    <aside className="panel mission code-window" aria-label={`Profile: ${PROFILE.name}, Software Engineer, graduating ${PROFILE.graduation}, open to work`}>
      <div className="mission-top">
        <span className="dots"><i /><i /><i /></span>
        <span className="tabs"><b>salman.config.ts</b><span>projects.json</span></span>
      </div>
      <pre className="code" aria-hidden>
        {lines.map((l, i) => (
          <div className="ln" key={i}>
            <span className="no">{i + 1}</span>
            <span dangerouslySetInnerHTML={{ __html: highlight(l) || " " }} />
            {i === lines.length - 1 && <span className="cursor" />}
          </div>
        ))}
      </pre>
      <div className="code-status">
        <span><i className="dot-live" /> main</span>
        <span className={done ? "ok" : ""}>{done ? `✓ ${tests} tests passing` : "● compiling…"}</span>
        <span>TypeScript</span>
        <span className="status live pulse">Open to work</span>
      </div>
    </aside>
  );
}
