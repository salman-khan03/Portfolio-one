"use client";
// Pinned statement: the screen holds still while each word lights up as you scroll.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";

const TEXT =
  "I build backend systems and AI products that show their work. Every project here is tested, measured, and honest about what it knows, so you can judge the engineering, not the adjectives.";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const words = gsap.utils.toArray<HTMLElement>(".manifesto .w");
    if (prefersReducedMotion()) { gsap.set(words, { opacity: 1 }); return; }
    gsap.fromTo(words, { opacity: 0.12, y: 8 }, {
      opacity: 1, y: 0, stagger: 0.08, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    gsap.fromTo(".manifesto .eyebrow", { opacity: 0 }, { opacity: 1, scrollTrigger: { trigger: root.current, start: "top 60%", end: "top top", scrub: true } });
  }, { scope: root });

  return (
    <section className="manifesto" ref={root} data-scene="1">
      <div className="manifesto-sticky">
        <div className="container">
          <div className="eyebrow" data-scramble>README.md</div>
          <p className="manifesto-text">
            {TEXT.split(" ").map((w, i) => (
              <span key={i} className={`w${/tested|measured|honest|engineering/.test(w) ? " hl" : ""}`}>{w} </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
