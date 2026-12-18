"use client";
// Fades `.reveal` elements in as they scroll into view, including ones rendered later.
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reducedMotion } from "@/lib/client";

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const showAll = !("IntersectionObserver" in window) || reducedMotion();
    const io = showAll ? null : new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io!.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (io) io.observe(el); else el.classList.add("in");
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io?.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}
