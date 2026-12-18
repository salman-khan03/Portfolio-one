import Link from "next/link";
import { PROFILE, PROJECTS, allSkills } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import SkillsGrid from "@/components/SkillsGrid";
import { CtaButtons, Socials } from "@/components/Socials";
import { AskAIButton, GitHubStat, TypedLine, TypedRoles } from "@/components/HomeClient";
import { ArrowIcon, SparkIcon } from "@/components/Icons";

const AGENT_STEPS = ["Parse job description", "Extract requirements", "Match against skill graph", "Gather project evidence", "Check role constraints", "Draft outreach message"];

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);
  const totalTests = PROJECTS.reduce((s, p) => s + (p.tests || 0), 0);
  const testedProjects = PROJECTS.filter((p) => p.tests).length;
  const shipped = PROJECTS.filter((p) => p.status === "complete" || p.status === "live").length;
  const [first, ...rest] = PROFILE.name.split(" ").reverse();
  const year = PROFILE.graduation.split(" ").pop();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <TypedLine text="whoami --role=software-engineer" />
            <h1>
              <span className="name-line">{rest.reverse().join(" ")}</span>
              <span className="name-line gradient-text">{first}</span>
            </h1>
            <TypedRoles />
            <p className="lead">{PROFILE.tagline}</p>
            <div className="hero-ctas"><CtaButtons /></div>
            <Socials />
          </div>
          <aside className="panel mission" aria-label="Quick facts for recruiters">
            <div className="mission-top"><span className="dots"><i /><i /><i /></span><span>mission-control.status</span></div>
            <div className="orbit-wrap" aria-hidden>
              <div className="orbit o2"><span className="sat">Python</span><span className="sat s2">TypeScript</span><span className="sat s3">FastAPI</span></div>
              <div className="orbit o1"><span className="sat">AI</span><span className="sat s2">SQL</span></div>
              <div className="planet" />
            </div>
            <div className="mission-rows">
              <div className="mission-row"><span>Status</span><span className="status live pulse">Open to work</span></div>
              <div className="mission-row"><span>Role</span><span>SWE · New Grad {year}</span></div>
              <div className="mission-row"><span>Focus</span><span>Backend · Full-stack · AI</span></div>
              <div className="mission-row"><span>Graduates</span><span>{PROFILE.graduation}</span></div>
              <div className="mission-row"><span>Base</span><span>{PROFILE.location} · relocating OK</span></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-tight">
        <div className="container stats">
          <div className="panel stat reveal"><div className="stat-value gradient-text">{shipped}</div><div className="stat-label">projects shipped</div></div>
          <div className="panel stat reveal"><div className="stat-value gradient-text">{totalTests}</div><div className="stat-label">automated tests across {testedProjects} projects</div></div>
          <div className="panel stat reveal"><div className="stat-value gradient-text">{allSkills().length}</div><div className="stat-label">skills, each linked to a project</div></div>
          <GitHubStat />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Featured work</div>
            <h2>Things I&apos;ve built and measured</h2>
            <p className="lead">Each project links to its code, its tests, and the numbers behind it.</p>
          </div>
          <div className="projects-grid">{featured.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          <div style={{ marginTop: "2rem" }} className="reveal"><Link className="btn" href="/projects">See all {PROJECTS.length} projects <ArrowIcon /></Link></div>
        </div>
      </section>

      <section>
        <div className="container agent-grid">
          <div className="reveal">
            <div className="eyebrow">For recruiters</div>
            <h2>Paste your job description. <span className="gradient-text">My agent checks the fit.</span></h2>
            <p className="lead">The Job Fit Agent reads your role, maps each requirement to evidence in my projects, flags honest gaps, and drafts an outreach message, all in your browser.</p>
            <div className="hero-ctas">
              <Link className="btn btn-primary" href="/agent"><SparkIcon /> Try the Job Fit Agent</Link>
              <AskAIButton />
            </div>
          </div>
          <div className="panel panel-pad reveal">
            <ol className="agent-steps">
              {AGENT_STEPS.map((s, i) => (
                <li className="agent-step done" key={s}><span className="ico"><span>{i + 1}</span></span><div><b>{s}</b><small>deterministic · cited · instant</small></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Skills</div>
            <h2>Every skill is backed by a project</h2>
            <p className="lead">Hover or focus a skill to see where I&apos;ve used it. The number is how many projects prove it.</p>
          </div>
          <SkillsGrid />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="panel cta-band reveal">
            <h2>Let&apos;s build something reliable.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>I&apos;m looking for a {PROFILE.lookingFor.charAt(0).toLowerCase() + PROFILE.lookingFor.slice(1)}.</p>
            <div className="hero-ctas"><CtaButtons /></div>
          </div>
        </div>
      </section>
    </>
  );
}
