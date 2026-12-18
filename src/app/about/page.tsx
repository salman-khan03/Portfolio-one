import type { Metadata } from "next";
import { ABOUT, PROFILE } from "@/lib/data";
import SkillsGrid from "@/components/SkillsGrid";
import { CtaButtons, Socials } from "@/components/Socials";

export const metadata: Metadata = {
  title: "About",
  description: "About Salman Aziz Khan: CS senior at North American University, graduating May 2027. How he works, what he's learning, and skills backed by projects.",
};

export default function About() {
  return (
    <>
      <section>
        <div className="container about-grid">
          <div className="reveal">
            <div className="eyebrow">About me</div>
            <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)" }}>Engineer who <span className="gradient-text">shows the work.</span></h1>
            {ABOUT.intro.map((p) => <p className="lead" key={p.slice(0, 20)}>{p}</p>)}
            <div className="hero-ctas"><CtaButtons /></div>
          </div>
          <aside className="panel panel-pad reveal">
            <div className="avatar" aria-hidden>{PROFILE.initials}</div>
            <h3>{PROFILE.name}</h3>
            <p className="muted">{PROFILE.title}</p>
            <ul className="fact-list">
              <li><b>Education</b> B.S. Computer Science, North American University</li>
              <li><b>Graduating</b> {PROFILE.graduation}</li>
              <li><b>Based in</b> {PROFILE.location} · {PROFILE.relocation}</li>
              <li><b>Looking for</b> {PROFILE.lookingFor}</li>
              <li><b>Email</b> <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            </ul>
            <div style={{ marginTop: "1.2rem" }}><Socials /></div>
          </aside>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="section-head reveal"><div className="eyebrow">How I work</div><h2>Principles</h2></div>
          <div className="principles">
            {ABOUT.principles.map((p) => <div className="panel principle reveal" key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container panel panel-pad reveal">
          <div className="eyebrow">Right now</div>
          <h2 style={{ fontSize: "1.6rem" }}>Currently</h2>
          <ul className="now-list">{ABOUT.currently.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>
      <section id="skills">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Skills & expertise</div>
            <h2>What I work with</h2>
            <p className="lead">Grouped by area. Each skill shows the projects that prove it.</p>
          </div>
          <SkillsGrid />
        </div>
      </section>
    </>
  );
}
