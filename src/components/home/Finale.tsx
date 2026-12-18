"use client";
// The closing line zooms toward you as you reach the bottom of the page.
import { useRef } from "react";
import { PROFILE } from "@/lib/data";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { CtaButtons, Socials } from "../Socials";

export default function Finale() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(".finale-title", { scale: 0.55, opacity: 0.2, letterSpacing: "0.2em" }, {
      scale: 1, opacity: 1, letterSpacing: "-0.03em", ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true },
    });
  }, { scope: root });

  return (
    <section className="finale" ref={root} data-scene="6">
      <div className="container">
        <h2 className="finale-title">Let&apos;s build something <span className="gradient-text">reliable.</span></h2>
        <p className="lead reveal" style={{ marginInline: "auto" }}>
          I&apos;m looking for a {PROFILE.lookingFor.charAt(0).toLowerCase() + PROFILE.lookingFor.slice(1)}.
        </p>
        <div className="hero-ctas reveal"><CtaButtons /></div>
        <div className="reveal" style={{ display: "flex", justifyContent: "center" }}><Socials /></div>
      </div>
    </section>
  );
}
