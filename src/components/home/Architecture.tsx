"use client";
// "How I build": a system diagram that assembles as you scroll. Connections draw
// themselves, nodes power on in order, and packets keep flowing once it's live.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";

type N = { id: string; x: number; y: number; title: string; sub: string; proof: string };
const NODES: N[] = [
  { id: "client", x: 90, y: 200, title: "Client", sub: "Next.js · React · TS", proof: "Bayou · World Cup Predictor" },
  { id: "api", x: 330, y: 200, title: "API", sub: "FastAPI · REST", proof: "Bayou · World Cup Predictor" },
  { id: "workers", x: 570, y: 90, title: "Workers", sub: "Celery · async jobs", proof: "Bayou" },
  { id: "ai", x: 570, y: 310, title: "AI layer", sub: "LLM · tools · RAG", proof: "Jarvis AI · this site" },
  { id: "db", x: 810, y: 200, title: "Data", sub: "Postgres · pgvector", proof: "Bayou (plus PostGIS)" },
];
const EDGES: [string, string][] = [["client", "api"], ["api", "workers"], ["api", "ai"], ["workers", "db"], ["ai", "db"]];
const pos = Object.fromEntries(NODES.map((n) => [n.id, n]));
const path = (a: N, b: N) => {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x + 70} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x - 70} ${b.y}`;
};

export default function Architecture() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const edges = gsap.utils.toArray<SVGPathElement>(".arch-edge");
    edges.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
    if (prefersReducedMotion()) {
      gsap.set(edges, { strokeDashoffset: 0 });
      gsap.set(".arch-node", { opacity: 1 });
      root.current?.classList.add("live");
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current, start: "top 70%", end: "center 45%", scrub: 0.6,
        onUpdate: (st) => root.current?.classList.toggle("live", st.progress > 0.92),
      },
    });
    tl.from(".arch-node[data-id=client]", { opacity: 0, scale: 0.8, transformOrigin: "center" })
      .to(edges[0], { strokeDashoffset: 0 })
      .from(".arch-node[data-id=api]", { opacity: 0, scale: 0.8, transformOrigin: "center" }, "<0.6")
      .to([edges[1], edges[2]], { strokeDashoffset: 0 })
      .from(".arch-node[data-id=workers], .arch-node[data-id=ai]", { opacity: 0, scale: 0.8, transformOrigin: "center", stagger: 0.2 }, "<0.6")
      .to([edges[3], edges[4]], { strokeDashoffset: 0 })
      .from(".arch-node[data-id=db]", { opacity: 0, scale: 0.8, transformOrigin: "center" }, "<0.6")
      .from(".arch-caption li", { opacity: 0, x: -20, stagger: 0.15 });
  }, { scope: root });

  return (
    <section className="arch" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow" data-scramble>system.design</div>
          <h2>How I build: <span className="gradient-text">end to end.</span></h2>
          <p className="lead">The architecture I keep coming back to. Every box is something I&apos;ve shipped in a project on this site.</p>
        </div>
        <div className="panel arch-board">
          <svg viewBox="0 0 900 400" role="img" aria-label="Client to API; API to background workers and an AI layer; both write to a Postgres database with pgvector and PostGIS.">
            <defs>
              <linearGradient id="edge" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#818cf8" /></linearGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            {EDGES.map(([a, b], i) => {
              const d = path(pos[a], pos[b]);
              return (
                <g key={a + b}>
                  <path className="arch-edge" d={d} />
                  <circle className="arch-packet" r="4" filter="url(#glow)">
                    <animateMotion dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" path={d} begin={`${i * 0.3}s`} />
                  </circle>
                </g>
              );
            })}
            {NODES.map((n) => (
              <g className="arch-node" data-id={n.id} key={n.id} transform={`translate(${n.x - 70} ${n.y - 34})`}>
                <rect width="140" height="68" rx="12" />
                <circle className="led" cx="14" cy="14" r="3.5" />
                <text x="70" y="32" className="t1">{n.title}</text>
                <text x="70" y="50" className="t2">{n.sub}</text>
              </g>
            ))}
          </svg>
          <ul className="arch-caption">
            {NODES.map((n) => <li key={n.id}><b>{n.title}</b> <span>{n.sub}</span> <em>→ {n.proof}</em></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
