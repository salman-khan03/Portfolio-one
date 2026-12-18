"use client";
import { useRef } from "react";
import { PROFILE } from "@/lib/data";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { CtaButtons, Socials } from "../Socials";
import { TypedLine, TypedRoles } from "../HomeClient";

const chars = (text: string, cls = "") =>
  text.split("").map((ch, i) => (
    <span className={`ch ${cls}`} key={i} aria-hidden>{ch === " " ? "\u00a0" : ch}</span>
  ));

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const words = PROFILE.name.split(" ");
  const last = words.pop()!;
  const year = PROFILE.graduation.split(" ").pop();

  useGSAP(() => {
    gsap.set([".hero-copy", ".mission", ".scroll-cue"], { visibility: "visible" });
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero .ch", { yPercent: 120, rotateX: -80, opacity: 0, duration: 1.3, stagger: 0.035 })
      .from(".hero-role, .hero .lead", { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.9")
      .from(".hero-ctas > *, .hero-socials > *", { y: 24, opacity: 0, duration: 0.9, stagger: 0.06 }, "-=0.8")
      .from(".mission", { opacity: 0, y: 60, rotateY: -25, duration: 1.4 }, "-=1.2")
      .from(".scroll-cue", { opacity: 0, y: -10, duration: 0.8 }, "-=0.6");

    // Scroll away: copy lifts and fades, the card tilts back into space.
    gsap.to(".hero-copy", { y: -140, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".mission", { y: -60, rotateX: 18, rotateY: 14, scale: 0.86, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "15% top", end: "bottom top", scrub: true } });
    gsap.to(".scroll-cue", { opacity: 0, scrollTrigger: { trigger: root.current, start: "5% top", end: "20% top", scrub: true } });
  }, { scope: root });

  return (
    <section className="hero" ref={root} data-scene="0">
      <div className="container hero-grid">
        <div className="hero-copy">
          <TypedLine text="whoami --role=software-engineer" />
          <h1 aria-label={PROFILE.name}>
            <span className="name-line">{chars(words.join(" "))}</span>
            <span className="name-line">{chars(last, "grad")}</span>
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
      <div className="scroll-cue" aria-hidden><span className="mouse"><i /></span>Scroll to explore</div>
    </section>
  );
}
