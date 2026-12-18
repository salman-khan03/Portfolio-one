"use client";
// Animated starfield: three parallax layers, twinkling, and the odd shooting star.
// Pauses when the tab is hidden; one still frame for reduced-motion users.
import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/client";

type Star = { x: number; y: number; r: number; layer: number; tw: number; speed: number; c: string };

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const COLORS = ["#ffffff", "#cfe9ff", "#a5f3fc", "#ddd6fe"];
    let w = 0, h = 0, raf = 0, mouseX = 0, mouseY = 0, scrollY = 0;
    let stars: Star[] = [];
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((w * h) / 5200), 320);
      stars = Array.from({ length: count }, () => {
        const layer = Math.random() < 0.6 ? 0 : Math.random() < 0.75 ? 1 : 2;
        return { x: Math.random() * w, y: Math.random() * h, r: [0.5, 0.9, 1.4][layer] * (0.7 + Math.random() * 0.6), layer,
          tw: Math.random() * Math.PI * 2, speed: 0.004 + Math.random() * 0.012, c: COLORS[(Math.random() * COLORS.length) | 0] };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const depth = (s.layer + 1) * 0.6;
        const px = (((s.x - mouseX * depth * 8) % w) + w) % w;
        const py = (((s.y - scrollY * depth * 0.08 - mouseY * depth * 6) % h) + h) % h;
        const a = 0.45 + 0.55 * Math.abs(Math.sin(s.tw + t * s.speed * 0.06));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!shooting && Math.random() < 0.004) {
        shooting = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, vx: 9 + Math.random() * 5, vy: 3 + Math.random() * 2, life: 1 };
      }
      if (shooting) {
        const s = shooting;
        const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
        g.addColorStop(0, `rgba(165,243,252,${s.life})`);
        g.addColorStop(1, "rgba(165,243,252,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
        ctx.stroke();
        s.x += s.vx; s.y += s.vy; s.life -= 0.018;
        if (s.life <= 0) shooting = null;
      }
    };
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop); };
    const onMouse = (e: MouseEvent) => { mouseX = e.clientX / w - 0.5; mouseY = e.clientY / h - 0.5; };
    const onScroll = () => { scrollY = window.scrollY; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };

    resize();
    window.addEventListener("resize", resize);
    if (reducedMotion()) {
      draw(0);
      return () => window.removeEventListener("resize", resize);
    }
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <div className="grid-overlay" aria-hidden />
      <canvas id="starfield" ref={ref} aria-hidden />
    </>
  );
}
