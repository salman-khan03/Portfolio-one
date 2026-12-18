"use client";
// The agent's six steps complete one by one as you scroll through the section.
import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { openChat } from "@/lib/client";
import { BotIcon, SparkIcon } from "../Icons";

const STEPS = ["Parse job description", "Extract requirements", "Match against skill graph", "Gather project evidence", "Check role constraints", "Draft outreach message"];

export default function AgentTeaser() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLElement>(".agent-steps .agent-step", root.current);
    if (prefersReducedMotion()) { items.forEach((el) => el.classList.add("done")); return; }
    ScrollTrigger.create({
      trigger: root.current, start: "top 65%", end: "bottom 60%", scrub: true,
      onUpdate: (st) => {
        const n = st.progress * (items.length + 0.5);
        items.forEach((el, i) => {
          el.classList.toggle("done", n > i + 1);
          el.classList.toggle("active", n > i && n <= i + 1);
        });
      },
    });
  }, { scope: root });

  return (
    <section ref={root} data-scene="5">
      <div className="container agent-grid">
        <div className="reveal" data-anim="left">
          <div className="eyebrow" data-scramble>for.recruiters</div>
          <h2>Paste your job description. <span className="gradient-text">My agent checks the fit.</span></h2>
          <p className="lead">The Job Fit Agent reads your role, maps each requirement to evidence in my projects, flags honest gaps, and drafts an outreach message, all in your browser.</p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" href="/agent"><SparkIcon /> Try the Job Fit Agent</Link>
            <button className="btn" type="button" onClick={() => openChat("Why should we hire him?")}><BotIcon /> Ask my AI</button>
          </div>
        </div>
        <div className="panel panel-pad reveal" data-anim="right">
          <ol className="agent-steps">
            {STEPS.map((s, i) => (
              <li className="agent-step" key={s}><span className="ico"><span>{i + 1}</span></span><div><b>{s}</b><small>deterministic · cited · instant</small></div></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
