"use client";
// Custom cursor (dot + trailing ring) and magnetic buttons. Desktop pointers only.
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    document.documentElement.classList.add("has-cursor");
    const xDot = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const yDot = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const xRing = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const yRing = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e: MouseEvent) => { xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("a, button, [data-cursor], input, textarea, select, .skill");
      ring.current?.classList.toggle("hover", !!t);
      const label = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (ring.current) ring.current.dataset.label = label;
    };
    // Magnetic pull on primary buttons.
    const magnets = new Map<HTMLElement, (e: MouseEvent) => void>();
    const leaveFns = new Map<HTMLElement, () => void>();
    const bind = () => {
      document.querySelectorAll<HTMLElement>(".btn-primary, .icon-btn, .chat-fab").forEach((el) => {
        if (magnets.has(el)) return;
        const mv = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4, ease: "power3" });
        };
        const lv = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
        el.addEventListener("mousemove", mv);
        el.addEventListener("mouseleave", lv);
        magnets.set(el, mv);
        leaveFns.set(el, lv);
      });
    };
    bind();
    const mo = new MutationObserver(bind);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      mo.disconnect();
      magnets.forEach((fn, el) => el.removeEventListener("mousemove", fn));
      leaveFns.forEach((fn, el) => el.removeEventListener("mouseleave", fn));
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden />
      <div className="cursor-ring" ref={ring} aria-hidden />
    </>
  );
}
