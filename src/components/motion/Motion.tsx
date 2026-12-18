"use client";
// Site-wide scroll choreography, re-applied on every page:
//  .reveal                 fades/slides in (data-anim="up|left|right|scale|clip")
//  [data-parallax="0.2"]   drifts at a different speed than the page
//  .line-draw              grows from 0 → 100% height as it scrolls past
//  .split-words            words light up one by one, scrubbed to scroll
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 60, opacity: 0 },
  left: { x: -80, opacity: 0 },
  right: { x: 80, opacity: 0 },
  scale: { scale: 0.85, opacity: 0, y: 30 },
  clip: { clipPath: "inset(0 0 100% 0)", y: 30, opacity: 0 },
};

export default function Motion() {
  const path = usePathname();

  useGSAP(
    () => {
      (window as unknown as { __motionReady?: boolean }).__motionReady = true;
      const reduced = prefersReducedMotion();
      const els = gsap.utils.toArray<HTMLElement>(".reveal");
      if (reduced) {
        gsap.set(els, { opacity: 1, clearProps: "transform" });
        return;
      }

      els.forEach((el) => gsap.set(el, FROM[el.dataset.anim ?? "up"] ?? FROM.up));
      ScrollTrigger.batch(els, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { x: 0, y: 0, scale: 1, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "expo.out", stagger: 0.09, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.2;
        gsap.to(el, { yPercent: -100 * speed, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>(".line-draw").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 60%", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>(".split-words").forEach((el) => {
        if (!el.dataset.split) {
          el.innerHTML = el.textContent!.split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
          el.dataset.split = "1";
        }
        gsap.fromTo(el.querySelectorAll(".w"), { opacity: 0.14 }, {
          opacity: 1, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });

      // Decode effect: mono labels scramble through glyphs before settling.
      const GLYPHS = "!<>-_\\/[]{}=+*^?#01";
      gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((el) => {
        const final = el.dataset.text ?? el.textContent ?? "";
        el.dataset.text = final;
        ScrollTrigger.create({
          trigger: el, start: "top 90%", once: true,
          onEnter: () => {
            const state = { p: 0 };
            gsap.to(state, {
              p: 1, duration: 0.9, ease: "power2.out",
              onUpdate: () => {
                const done = Math.floor(state.p * final.length);
                el.textContent = final.split("").map((ch, i) => (i < done || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
              },
              onComplete: () => { el.textContent = final; },
            });
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to, duration: 1.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString(); },
        });
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [path], revertOnUpdate: true }
  );

  return null;
}
