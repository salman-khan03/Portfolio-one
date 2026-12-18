"use client";
// Desktop: the section pins and vertical scroll drives a horizontal reel of projects.
// Mobile: cards stack on top of each other as you scroll (sticky stack).
import Link from "next/link";
import { useRef } from "react";
import { PROJECTS } from "@/lib/data";
import { asset } from "@/lib/paths";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { OpenProjectButton, STATUS_LABEL } from "../ProjectModal";
import { ArrowIcon, BookIcon, ExternalIcon, GitHubIcon, PlayIcon } from "../Icons";

export default function ProjectReel() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const list = PROJECTS;

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + 80;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current, start: "top top", end: () => `+=${distance()}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => {
            const bar = root.current?.querySelector<HTMLElement>(".reel-bar i");
            if (bar) bar.style.transform = `scaleX(${st.progress})`;
            const idx = Math.min(list.length, Math.floor(st.progress * list.length) + 1);
            const n = root.current?.querySelector(".reel-count b");
            if (n) n.textContent = String(idx).padStart(2, "0");
          },
        },
      });
      gsap.utils.toArray<HTMLElement>(".reel-card").forEach((card) => {
        gsap.fromTo(card.querySelector(".thumb img"), { xPercent: -12, scale: 1.2 }, {
          xPercent: 12, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
        gsap.fromTo(card, { rotateY: -18, scale: 0.88, opacity: 0.4 }, {
          rotateY: 0, scale: 1, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true },
        });
      });
    });
    mm.add("(max-width: 899px)", () => {
      gsap.utils.toArray<HTMLElement>(".reel-card").forEach((card, i, all) => {
        if (i === all.length - 1) return;
        gsap.to(card, {
          scale: 0.9, opacity: 0.55, ease: "none",
          scrollTrigger: { trigger: all[i + 1], start: "top 85%", end: "top 15%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="reel" ref={root} id="work" data-scene="2">
      <div className="reel-head container">
        <div>
          <div className="eyebrow" data-scramble>selected.work</div>
          <h2>Shipped, tested, <span className="gradient-text">measured.</span></h2>
        </div>
        <div className="reel-meta">
          <div className="reel-count"><b>01</b> / {String(list.length).padStart(2, "0")}</div>
          <div className="reel-bar"><i /></div>
        </div>
      </div>
      <div className="reel-track" ref={track}>
        {list.map((p, i) => (
          <article className="reel-card panel" key={p.id} data-cursor="View">
            <div className="reel-index">{String(i + 1).padStart(2, "0")}</div>
            <div className="thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(p.thumbnail)} alt={`${p.name} thumbnail`} loading="lazy" />
              <span className={`status ${p.status}${p.status === "in-progress" ? " pulse" : ""}`}>{STATUS_LABEL[p.status]}</span>
              {p.links.video && <span className="play"><PlayIcon size={12} /> Video</span>}
            </div>
            <div className="card-body">
              <div className="card-cat">{p.category} · {p.year}</div>
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
              {p.metrics.length > 0 && (
                <div className="card-metrics">
                  {p.metrics.slice(0, 2).map((m) => <span className="metric-pill" key={m.label}><b>{m.value}</b> {m.label}</span>)}
                </div>
              )}
              <div className="chips">{p.stack.slice(0, 5).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
              <div className="card-actions">
                <OpenProjectButton id={p.id}><BookIcon /> Case study</OpenProjectButton>
                {p.links.github ? <a className="btn btn-sm" href={p.links.github} target="_blank" rel="noopener"><GitHubIcon /> Code</a> : <span className="chip violet">Code on request</span>}
                {p.links.demo && <a className="btn btn-sm" href={p.links.demo} target="_blank" rel="noopener"><ExternalIcon /> Live demo</a>}
                {p.links.video && <OpenProjectButton id={p.id} video><PlayIcon /> Video</OpenProjectButton>}
              </div>
            </div>
          </article>
        ))}
        <Link className="reel-card reel-end panel" href="/projects" data-cursor="Open">
          <span className="eyebrow">All projects</span>
          <h3>Filter, search and open every case study</h3>
          <span className="btn btn-primary">Open all projects <ArrowIcon /></span>
        </Link>
      </div>
    </section>
  );
}
