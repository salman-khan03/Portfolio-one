"use client";
// Endless skill marquees that speed up and reverse with your scroll.
import { useRef } from "react";
import { SKILLS } from "@/lib/data";
import { gsap, useGSAP, scrollState, prefersReducedMotion } from "@/lib/motion";

export default function Marquee() {
  const root = useRef<HTMLElement>(null);
  const all = SKILLS.flatMap((g) => g.items.map((s) => s.name));
  const rows = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tracks = gsap.utils.toArray<HTMLElement>(".mq-track");
    const pos = tracks.map(() => 0);
    let dir = 1;
    const tick = (_t: number, dt: number) => {
      const v = scrollState.velocity;
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
      const speed = (0.05 + Math.min(Math.abs(v), 50) * 0.02) * dt;
      tracks.forEach((el, i) => {
        const half = el.scrollWidth / 2;
        const sign = i % 2 === 0 ? -1 : 1;
        pos[i] = (pos[i] + sign * dir * speed) % half;
        if (pos[i] > 0) pos[i] -= half;
        el.style.transform = `translate3d(${pos[i]}px,0,0)`;
      });
    };
    gsap.ticker.add(tick);
    gsap.fromTo(".mq-row", { rotate: -4 }, { rotate: 2, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    return () => gsap.ticker.remove(tick);
  }, { scope: root });

  return (
    <section className="marquee" ref={root} aria-label="Skills" data-scene="3">
      {rows.map((row, r) => (
        <div className={`mq-row mq-${r}`} key={r}>
          <div className="mq-track">
            {[...row, ...row].map((s, i) => <span key={i} className="mq-item">{s}<i>✦</i></span>)}
          </div>
        </div>
      ))}
    </section>
  );
}
