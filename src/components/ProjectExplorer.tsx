"use client";
import { useMemo, useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const has = (p: Project, re: RegExp) => re.test(`${p.category} ${p.stack.join(" ")}`);
const FILTERS: { id: string; label: string; test: (p: Project) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "ai", label: "AI & Agents", test: (p) => has(p, /\bai\b|agent|rag|llm|\bml\b|machine/i) },
  { id: "backend", label: "Backend", test: (p) => has(p, /backend|fastapi|spring|express|node|serverless/i) },
  { id: "fullstack", label: "Full-Stack", test: (p) => has(p, /full-stack|next\.js|react/i) },
  { id: "data", label: "Data", test: (p) => has(p, /postgres|data|vector|postgis|supabase/i) },
  { id: "wip", label: "In progress", test: (p) => p.status === "in-progress" || p.status === "planned" },
];

export default function ProjectExplorer() {
  const [active, setActive] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const f = FILTERS.find((x) => x.id === active)!;
    const needle = q.trim().toLowerCase();
    return PROJECTS.filter(f.test).filter((p) => !needle || `${p.name} ${p.tagline} ${p.summary} ${p.stack.join(" ")} ${p.category}`.toLowerCase().includes(needle));
  }, [active, q]);

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f.id} className="filter-btn" type="button" aria-pressed={active === f.id} onClick={() => setActive(f.id)}>{f.label}</button>
        ))}
        <input className="search" type="search" placeholder="Search projects or tech (e.g. FastAPI)" aria-label="Search projects" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="projects-grid" id="grid">
        {list.length ? list.map((p) => <ProjectCard key={p.id} p={p} />) : <div className="panel empty-state">No projects match “{q}”.</div>}
      </div>
    </>
  );
}
