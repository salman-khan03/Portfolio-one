import type { Project } from "@/lib/data";
import { asset } from "@/lib/paths";
import { BookIcon, ExternalIcon, GitHubIcon, PlayIcon } from "./Icons";
import { OpenProjectButton, STATUS_LABEL } from "./ProjectModal";

export default function ProjectCard({ p }: { p: Project }) {
  const L = p.links;
  return (
    <article className="panel project-card reveal" id={`card-${p.id}`}>
      <div className="thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(p.thumbnail)} alt={`${p.name} thumbnail`} loading="lazy" width={800} height={450} />
        <span className={`status ${p.status}${p.status === "in-progress" ? " pulse" : ""}`}>{STATUS_LABEL[p.status]}</span>
        {L.video && <span className="play"><PlayIcon size={12} /> Video</span>}
      </div>
      <div className="card-body">
        <div className="card-cat">{p.category} · {p.year}</div>
        <h3>{p.name}</h3>
        <p>{p.tagline}</p>
        {p.metrics.length > 0 && (
          <div className="card-metrics">
            {p.metrics.slice(0, 2).map((m) => <span className="metric-pill" key={m.label}><b>{m.value}</b> {m.label}</span>)}
          </div>
        )}
        <div className="chips">
          {p.stack.slice(0, 6).map((s) => <span className="chip" key={s}>{s}</span>)}
          {p.stack.length > 6 && <span className="chip">+{p.stack.length - 6}</span>}
        </div>
        <div className="card-actions">
          <OpenProjectButton id={p.id}><BookIcon /> Case study</OpenProjectButton>
          {L.github ? (
            <a className="btn btn-sm" href={L.github} target="_blank" rel="noopener"><GitHubIcon /> Code</a>
          ) : (
            <span className="chip violet" title="Repository is private">Code on request</span>
          )}
          {L.demo && <a className="btn btn-sm" href={L.demo} target="_blank" rel="noopener"><ExternalIcon /> Live demo</a>}
          {L.video && <OpenProjectButton id={p.id} video><PlayIcon /> Video</OpenProjectButton>}
        </div>
      </div>
    </article>
  );
}
