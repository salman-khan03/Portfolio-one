import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Salman Aziz Khan: Jarvis AI, Bayou, World Cup 2026 Predictor, an agentic GitHub workflow capstone and more, with code, demos, videos and case studies.",
};

export default function Projects() {
  return (
    <section>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow" data-scramble>projects/</div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)" }}>Selected <span className="gradient-text">work.</span></h1>
          <p className="lead">{PROJECTS.length} projects with code, live demos, videos and case studies. Open a card for the problem, what I built, and the results.</p>
        </div>
        <ProjectExplorer />
      </div>
    </section>
  );
}
