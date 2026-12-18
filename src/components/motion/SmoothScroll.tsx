"use client";
// Lenis smooth scrolling, synced to GSAP's ticker so ScrollTrigger animations
// stay frame-perfect. Disabled for reduced-motion users.
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger, scrollState, prefersReducedMotion } from "@/lib/motion";

export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollState.progress = max > 0 ? window.scrollY / max : 0;
    };
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.05, smoothWheel: true });
      lenis.on("scroll", (l: Lenis) => {
        ScrollTrigger.update();
        scrollState.velocity += (l.velocity - scrollState.velocity) * 0.2;
        onScroll();
      });
      const raf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      // Let in-page links (#skills etc.) glide too.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (a && a.hash.length > 1 && document.querySelector(a.hash)) {
          e.preventDefault();
          lenis!.scrollTo(a.hash, { offset: -80 });
        }
      };
      document.addEventListener("click", onClick);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      // Decay velocity when idle.
      const decay = () => { scrollState.velocity *= 0.92; };
      gsap.ticker.add(decay);
      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.remove(decay);
        document.removeEventListener("click", onClick);
        lenis!.destroy();
      };
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // New page: jump to top and re-measure every trigger.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!location.hash) lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [path]);

  return null;
}
