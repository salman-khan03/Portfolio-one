"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PROFILE } from "@/lib/data";
import { asset } from "@/lib/paths";
import { openTerminal } from "@/lib/client";
import { FileIcon, TerminalIcon } from "./Icons";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/agent", label: "Job Fit Agent", cls: "nav-agent" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(false);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.userAgent));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <nav className="container nav" aria-label="Main">
          <Link className="brand" href="/" aria-label={`${PROFILE.name}, home`}>
            <span className="brand-mark">{PROFILE.initials}</span>
            <span>
              {PROFILE.name}
              <small>SWE · NEW GRAD {PROFILE.graduation.split(" ").pop()}</small>
            </span>
          </Link>
          <ul className={`nav-links${open ? " open" : ""}`} id="nav-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={n.cls} aria-current={path === n.href ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <button className="cmdk" type="button" onClick={openTerminal} aria-label="Open terminal">
              <TerminalIcon size={14} />
              <span className="label">{mac ? "⌘" : "Ctrl"} K</span>
            </button>
            <a className="btn btn-sm btn-primary btn-resume" href={asset(PROFILE.resume)} target="_blank" rel="noopener">
              <FileIcon /> Résumé
            </a>
            <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
              <span /><span /><span />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
