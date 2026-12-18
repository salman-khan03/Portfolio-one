"use client";
// Mission-control terminal: Ctrl/⌘ + K or "/" to open. Type `help`.
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { EXPERIENCE, PROFILE, PROJECTS, SKILLS } from "@/lib/data";
import { asset } from "@/lib/paths";
import { openChat } from "@/lib/client";

const PAGES: Record<string, string> = { home: "/", about: "/about", experience: "/experience", projects: "/projects", agent: "/agent", contact: "/contact" };
type Line = { id: number; node: ReactNode };

export default function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const past = useRef<string[]>([]);
  const idx = useRef(0);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLDivElement>(null);
  const greeted = useRef(false);

  const print = useCallback((node: ReactNode) => setLines((l) => [...l, { id: nextId.current++, node }]), []);
  const go = useCallback((href: string) => {
    print(<span className="dim">→ opening {href}</span>);
    setTimeout(() => { setOpen(false); router.push(href); }, 250);
  }, [print, router]);

  const commands: Record<string, (arg: string) => void> = {
    help: () => print(
      <>
        <span className="hl">Available commands</span>{"\n"}
        {"  whoami            who is Salman\n  projects          list projects        open <id>   open one\n  skills            skills by area\n  experience        experience timeline\n  goto <page>       home | about | experience | projects | agent | contact\n  resume            open résumé          github | linkedin | email\n  ask <question>    ask the AI assistant\n  fit               open the Job Fit Agent\n  clear             clear the screen     exit   close"}
      </>
    ),
    whoami: () => print(<><span className="ok">{PROFILE.name}</span> — {PROFILE.title}{"\n"}{PROFILE.tagline}{"\n"}Graduating {PROFILE.graduation} · {PROFILE.location} · {PROFILE.relocation}</>),
    projects: () => print(<>{PROJECTS.map((p) => <span key={p.id}>{"  "}<span className="hl">{p.id.padEnd(11)}</span> {p.name} <span className="dim">— {p.status}</span>{"\n"}</span>)}<span className="dim">type: open &lt;id&gt;</span></>),
    open: (arg) => {
      const p = PROJECTS.find((x) => x.id === arg || (arg && x.name.toLowerCase().startsWith(arg.toLowerCase())));
      if (!p) return print("usage: open <id> — try 'projects'");
      go(`/projects#${p.id}`);
    },
    skills: () => print(<>{SKILLS.map((g) => <span key={g.group}><span className="hl">{g.group}</span>: {g.items.map((s) => s.name).join(", ")}{"\n"}</span>)}</>),
    experience: () => print(<>{EXPERIENCE.map((e) => <span key={e.role}>{"  "}<span className="hl">{e.period}</span>  {e.role} · {e.org}{"\n"}</span>)}</>),
    goto: (arg) => (PAGES[arg] ? go(PAGES[arg]) : print(`unknown page. pages: ${Object.keys(PAGES).join(", ")}`)),
    cd: (arg) => commands.goto((arg || "home").replace(/^\.?\//, "")),
    ls: () => print(Object.keys(PAGES).map((p) => `${p}/`).join("  ")),
    resume: () => { window.open(asset(PROFILE.resume), "_blank", "noopener"); },
    github: () => { window.open(PROFILE.github, "_blank", "noopener"); },
    linkedin: () => { window.open(PROFILE.linkedin, "_blank", "noopener"); },
    email: () => { location.href = `mailto:${PROFILE.email}`; },
    contact: () => go("/contact"),
    fit: () => go("/agent"),
    ask: (arg) => { if (!arg) return print("usage: ask <question>"); setOpen(false); openChat(arg); },
    sudo: (arg) => {
      if (/hire/.test(arg)) { print(<span className="ok">[sudo] permission granted. Great choice. Opening the contact page…</span>); setTimeout(() => go("/contact"), 700); }
      else print("sudo: nice try 🙂 — try 'sudo hire salman'");
    },
    clear: () => setLines([]),
    exit: () => setOpen(false),
  };

  const run = (raw: string) => {
    const line = raw.trim();
    if (!line) return;
    print(<><span className="ok">visitor@sak:~$</span> {line}</>);
    past.current.push(line);
    idx.current = past.current.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const fn = commands[cmd.toLowerCase()];
    if (fn) fn(rest.join(" "));
    else print(<>command not found: {cmd} — type <span className="hl">help</span></>);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((document.activeElement as HTMLElement | null)?.tagName ?? "");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "/" && !typing) { e.preventDefault(); setOpen(true); }
      else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpen);
    return () => { document.removeEventListener("keydown", onKey); window.removeEventListener("open-terminal", onOpen); };
  }, []);
  useEffect(() => {
    if (!open) return;
    if (!greeted.current) { greeted.current = true; print(<><span className="ok">Welcome aboard, visitor.</span> Type <span className="hl">help</span> to see commands.</>); }
    setTimeout(() => inputRef.current?.focus(), 30);
  }, [open, print]);
  useEffect(() => { outRef.current?.scrollTo({ top: outRef.current.scrollHeight }); }, [lines]);

  return (
    <div className={`terminal${open ? " open" : ""}`} role="dialog" aria-label="Terminal" aria-hidden={!open}>
      <div className="modal-backdrop" onClick={() => setOpen(false)} />
      <div className="terminal-window">
        <div className="terminal-bar"><span className="dots"><i /><i /><i /></span><span>salman@mission-control: ~</span><span style={{ marginLeft: "auto" }}>esc to close</span></div>
        <div className="terminal-out" aria-live="polite" ref={outRef}>{lines.map((l) => <div key={l.id}>{l.node}</div>)}</div>
        <form className="terminal-in" onSubmit={(e) => { e.preventDefault(); run(value); setValue(""); }}>
          <span className="prompt">visitor@sak:~$</span>
          <input ref={inputRef} aria-label="Command" autoComplete="off" spellCheck={false} value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && idx.current > 0) setValue(past.current[--idx.current]);
              else if (e.key === "ArrowDown") { if (idx.current < past.current.length - 1) setValue(past.current[++idx.current]); else { idx.current = past.current.length; setValue(""); } }
              else if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(commands).find((c) => c.startsWith(value)); if (m) setValue(m + " "); }
            }} />
        </form>
      </div>
    </div>
  );
}
