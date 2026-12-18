"use client";
// Thin gradient bar at the top that fills as you scroll.
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 0.3 },
    });
  });
  return <div className="scroll-progress" ref={bar} aria-hidden />;
}
