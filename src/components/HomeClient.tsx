"use client";
import { useEffect, useState } from "react";
import { PROFILE, PROJECTS } from "@/lib/data";
import { openChat, reducedMotion } from "@/lib/client";
import { BotIcon } from "./Icons";

export function TypedLine({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return setN(text.length);
    const t = setInterval(() => setN((x) => (x >= text.length ? (clearInterval(t), x) : x + 1)), 45);
    return () => clearInterval(t);
  }, [text]);
  return <div className="hero-terminal-line"><span className="prompt">$</span> {text.slice(0, n)}<span className="cursor" /></div>;
}

export function TypedRoles() {
  const [shown, setShown] = useState(PROFILE.roles[0]);
  useEffect(() => {
    if (reducedMotion()) return;
    let r = 0, i = 0, del = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = PROFILE.roles[r];
      setShown(word.slice(0, i));
      let wait = del ? 35 : 70;
      if (!del && i < word.length) i++;
      else if (!del) { del = true; wait = 1600; }
      else if (i > 0) i--;
      else { del = false; r = (r + 1) % PROFILE.roles.length; }
      timer = setTimeout(tick, wait);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return <div className="hero-role">I&apos;m a <span className="typed">{shown}</span><span className="cursor" /></div>;
}

export function GitHubStat() {
  const fallback = PROJECTS.filter((p) => p.links.github).length;
  const [stat, setStat] = useState<{ value: string; label: string }>({ value: "—", label: "public GitHub repos" });
  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.githubUser}`, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((u) => setStat({ value: String(u.public_repos), label: "public GitHub repos (live)" }))
      .catch(() => setStat({ value: String(fallback), label: "open-source repos" }));
  }, [fallback]);
  return (
    <div className="panel stat reveal">
      <div className="stat-value gradient-text">{stat.value}</div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export function AskAIButton() {
  return <button className="btn" type="button" onClick={() => openChat("Why should we hire him?")}><BotIcon /> Ask my AI a question</button>;
}
