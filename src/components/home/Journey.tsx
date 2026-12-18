"use client";
// Experience timeline whose glowing line draws itself as you scroll.
import Link from "next/link";
import { EXPERIENCE } from "@/lib/data";

// Short, stable pseudo commit hash per entry, for the git-log look.
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7); };
import { ArrowIcon } from "../Icons";

export default function Journey() {
  return (
    <section data-scene="4">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow" data-scramble>git log --oneline</div>
          <h2>Where I&apos;ve been <span className="gradient-text">building.</span></h2>
        </div>
        <div className="timeline journey">
          <span className="line-draw" aria-hidden />
          {EXPERIENCE.map((e, i) => (
            <article className={`panel tl-item ${e.type} reveal`} data-anim={i % 2 ? "right" : "left"} key={e.role + e.org}>
              <div className="commit"><span className="hash">{hash(e.role + e.org)}</span>{i === 0 && <span className="ref">HEAD → main</span>}<span className="tl-type">{e.type}</span></div>
              <div className="tl-head"><h3>{e.role}</h3><span className="tl-period">{e.period}</span></div>
              <div className="tl-org">{e.org}</div>
              <ul>{e.points.slice(0, 1).map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="reveal" style={{ marginTop: "2rem" }}><Link className="btn" href="/experience">Full experience <ArrowIcon /></Link></div>
      </div>
    </section>
  );
}
