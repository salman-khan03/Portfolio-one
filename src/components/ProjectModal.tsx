"use client";
// Case-study modal shared by every page. Open it with useProjectModal().open(id).
// /projects#<id> deep links open it too.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { projectById, type Project } from "@/lib/data";
import { asset } from "@/lib/paths";
import { videoEmbed } from "@/lib/video";
import { BookIcon, ExternalIcon, GitHubIcon, PlayIcon } from "./Icons";

export const STATUS_LABEL: Record<Project["status"], string> = { live: "Live", complete: "Shipped", "in-progress": "In progress", planned: "Planned" };

type Ctx = { open: (id: string, opts?: { video?: boolean }) => void };
const ModalCtx = createContext<Ctx>({ open: () => {} });
export const useProjectModal = () => useContext(ModalCtx);

export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ id: string; video: boolean } | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  const open = useCallback((id: string, opts?: { video?: boolean }) => {
    if (!projectById(id)) return;
    lastFocus.current = document.activeElement as HTMLElement;
    setState({ id, video: !!opts?.video });
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
  }, []);
  const close = useCallback(() => {
    setState(null);
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id && projectById(id)) open(id); };
    if (/\/projects\/?$/.test(path)) fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [path, open]);
  useEffect(() => {
    document.body.style.overflow = state ? "hidden" : "";
    if (state) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && state && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state, close]);

  const p = state ? projectById(state.id) : undefined;
  const embed = p && state?.video ? videoEmbed(p.links.video) : null;

  return (
    <ModalCtx.Provider value={{ open }}>
      {children}
      <div className={`modal${p ? " open" : ""}`} id="project-modal" role="dialog" aria-modal="true" aria-hidden={!p} aria-label={p?.name}>
        <div className="modal-backdrop" onClick={close} />
        {p && (
          <div className="modal-dialog">
            <button ref={closeRef} className="modal-close" onClick={close} aria-label="Close">✕</button>
            <div className="modal-media">
              {embed?.kind === "iframe" ? (
                <iframe src={embed.src} title={`${p.name} video`} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              ) : embed?.kind === "video" ? (
                <video src={asset(embed.src)} controls preload="metadata" playsInline />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(p.thumbnail)} alt={p.name} />
              )}
            </div>
            <div className="modal-content">
              <div className="card-cat">{p.category} · {p.year} · <span className={`status ${p.status}`}>{STATUS_LABEL[p.status]}</span></div>
              <h2>{p.name}</h2>
              <p className="lead">{p.summary}</p>
              <div className="card-actions">
                {p.links.github ? (
                  <a className="btn btn-sm" href={p.links.github} target="_blank" rel="noopener"><GitHubIcon /> Source code</a>
                ) : (
                  <span className="chip violet">Source available on request</span>
                )}
                {p.links.demo && <a className="btn btn-sm btn-primary" href={p.links.demo} target="_blank" rel="noopener"><ExternalIcon /> Live demo</a>}
                {p.links.video && !state?.video && <button className="btn btn-sm" type="button" onClick={() => open(p.id, { video: true })}><PlayIcon /> Watch video</button>}
                {p.links.caseStudy && <a className="btn btn-sm" href={p.links.caseStudy} target="_blank" rel="noopener"><BookIcon /> Full write-up</a>}
              </div>
              <div className="case-grid">
                <div>
                  <h4>The problem</h4>
                  <p className="muted">{p.problem}</p>
                  <h4 style={{ marginTop: "1.2rem" }}>What I built</h4>
                  <ul className="case-list">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
                <div>
                  {p.metrics.length > 0 && (
                    <>
                      <h4>Results</h4>
                      <div className="metric-table">
                        {p.metrics.map((m) => <div className="metric-row" key={m.label}><span>{m.label}</span><b>{m.value}</b></div>)}
                      </div>
                      {p.metricsNote && <p className="disclaimer">{p.metricsNote}</p>}
                    </>
                  )}
                  <h4 style={{ marginTop: "1.2rem" }}>Tech stack</h4>
                  <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ModalCtx.Provider>
  );
}

/** Small client button that opens a project's case study or video. */
export function OpenProjectButton({ id, video = false, children }: { id: string; video?: boolean; children: ReactNode }) {
  const { open } = useProjectModal();
  return <button className="btn btn-sm" type="button" onClick={() => open(id, { video })}>{children}</button>;
}
