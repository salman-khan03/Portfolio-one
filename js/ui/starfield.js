// Animated starfield: three parallax layers, twinkling, and the odd shooting star.
// Pauses when the tab is hidden; draws one still frame for reduced-motion users.

import { reducedMotion } from "./util.js";

export function startStarfield() {
  const canvas = document.createElement("canvas");
  canvas.id = "starfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const grid = document.createElement("div");
  grid.className = "grid-overlay";
  document.body.prepend(grid);

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, stars = [], shooting = null, mouseX = 0, mouseY = 0, scrollY = 0, raf = 0;
  const COLORS = ["#ffffff", "#cfe9ff", "#a5f3fc", "#ddd6fe"];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.floor((w * h) / 5200), 320);
    stars = Array.from({ length: count }, () => {
      const layer = Math.random() < 0.6 ? 0 : Math.random() < 0.75 ? 1 : 2;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: [0.5, 0.9, 1.4][layer] * (0.7 + Math.random() * 0.6),
        layer,
        tw: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.012,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      };
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const depth = (s.layer + 1) * 0.6;
      const px = (s.x - mouseX * depth * 8 + w) % w;
      const py = (((s.y - scrollY * depth * 0.08 - mouseY * depth * 6) % h) + h) % h;
      const a = 0.45 + 0.55 * Math.abs(Math.sin(s.tw + t * s.speed * 0.06));
      ctx.globalAlpha = a;
      ctx.fillStyle = s.c;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.layer === 2 && a > 0.9) {
        ctx.globalAlpha = a * 0.25;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (!shooting && Math.random() < 0.004) {
      shooting = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, vx: 9 + Math.random() * 5, vy: 3 + Math.random() * 2, life: 1 };
    }
    if (shooting) {
      const s = shooting;
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
      grad.addColorStop(0, `rgba(165,243,252,${s.life})`);
      grad.addColorStop(1, "rgba(165,243,252,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
      ctx.stroke();
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.018;
      if (s.life <= 0 || s.x > w + 100 || s.y > h + 100) shooting = null;
    }
  }

  function loop(t) {
    draw(t);
    raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", resize);
  if (reducedMotion()) {
    draw(0);
    return;
  }
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX / w - 0.5;
    mouseY = e.clientY / h - 0.5;
  }, { passive: true });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(loop);
  });
  raf = requestAnimationFrame(loop);
}
