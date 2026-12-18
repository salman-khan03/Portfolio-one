import type { Metadata } from "next";
import { EXPERIENCE, PROJECTS } from "@/lib/data";
import { OpenProjectButton } from "@/components/ProjectModal";
import { BookIcon, GitHubIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Experience",
  description: "Experience timeline for Salman Aziz Khan: Extern × Pfizer AI externship, Break Through Tech agentic AI program, tutoring, education and certifications.",
};

const TYPE = { work: "Work", program: "Program", education: "Education", cert: "Certification" } as const;

export default function Experience() {
  const engineering = PROJECTS.filter((p) => p.status === "complete" || p.status === "live");
  return (
    <>
      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Experience</div>
            <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)" }}>Where I&apos;ve been <span className="gradient-text">building.</span></h1>
            <p className="lead">Work, programs, education and certifications. Most of my engineering experience is in shipped projects, listed below the timeline with their evidence.</p>
          </div>
          <div className="timeline journey">
            <span className="line-draw" aria-hidden />
            {EXPERIENCE.map((e) => (
              <article className={`panel tl-item ${e.type} reveal`} data-anim="right" key={e.role + e.org}>
                <div className="tl-type">{TYPE[e.type]}</div>
                <div className="tl-head"><h3>{e.role}</h3><span className="tl-period">{e.period}</span></div>
                <div className="tl-org">{e.org}{e.location && <span className="faint"> · {e.location}</span>}</div>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="chips">{e.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Engineering experience</div>
            <h2>Shipped projects</h2>
            <p className="lead">Production-style systems I designed, built and tested end to end.</p>
          </div>
          <div className="timeline">
            {engineering.map((p) => (
              <article className="panel tl-item reveal" key={p.id}>
                <div className="tl-type">Project · {p.category}</div>
                <div className="tl-head"><h3>{p.name}</h3><span className="tl-period">{p.year}</span></div>
                <ul>{p.built.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul>
                <div className="card-actions">
                  <OpenProjectButton id={p.id}><BookIcon /> Case study</OpenProjectButton>
                  {p.links.github && <a className="btn btn-sm" href={p.links.github} target="_blank" rel="noopener"><GitHubIcon /> Code</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
