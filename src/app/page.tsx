import { PROJECTS, allSkills } from "@/lib/data";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import ProjectReel from "@/components/home/ProjectReel";
import Marquee from "@/components/home/Marquee";
import Architecture from "@/components/home/Architecture";
import Journey from "@/components/home/Journey";
import AgentTeaser from "@/components/home/AgentTeaser";
import Finale from "@/components/home/Finale";
import { GitHubStat } from "@/components/HomeClient";

export default function Home() {
  const totalTests = PROJECTS.reduce((s, p) => s + (p.tests || 0), 0);
  const testedProjects = PROJECTS.filter((p) => p.tests).length;
  const shipped = PROJECTS.filter((p) => p.status === "complete" || p.status === "live").length;

  return (
    <>
      <Hero />
      <Manifesto />
      <section className="section-tight">
        <div className="container stats">
          <div className="panel stat reveal" data-anim="scale"><div className="stat-value gradient-text" data-count={shipped}>{shipped}</div><div className="stat-label">projects shipped</div></div>
          <div className="panel stat reveal" data-anim="scale"><div className="stat-value gradient-text" data-count={totalTests}>{totalTests}</div><div className="stat-label">automated tests across {testedProjects} projects</div></div>
          <div className="panel stat reveal" data-anim="scale"><div className="stat-value gradient-text" data-count={allSkills().length}>{allSkills().length}</div><div className="stat-label">skills, each linked to a project</div></div>
          <GitHubStat />
        </div>
      </section>
      <ProjectReel />
      <Architecture />
      <Marquee />
      <Journey />
      <AgentTeaser />
      <Finale />
    </>
  );
}
