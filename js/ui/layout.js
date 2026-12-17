// Shared header, footer and mobile menu for every page.

import { PROFILE } from "../data.js";
import { $, esc, ICONS } from "./util.js";

export const NAV = [
  { href: "index.html", label: "Home", page: "home" },
  { href: "about.html", label: "About", page: "about" },
  { href: "experience.html", label: "Experience", page: "experience" },
  { href: "projects.html", label: "Projects", page: "projects" },
  { href: "agent.html", label: "Job Fit Agent", page: "agent", cls: "nav-agent" },
  { href: "contact.html", label: "Contact", page: "contact" },
];

export function renderHeader(page) {
  const header = document.createElement("header");
  header.className = "site-header";
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  header.innerHTML = `
    <nav class="container nav" aria-label="Main">
      <a class="brand" href="index.html" aria-label="${esc(PROFILE.name)} — home">
        <span class="brand-mark">${esc(PROFILE.initials)}</span>
        <span>${esc(PROFILE.name)}<small>SWE · NEW GRAD ${esc(PROFILE.graduation.split(" ").pop())}</small></span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${NAV.map(
          (n) => `<li><a href="${n.href}" class="${n.cls || ""}" ${n.page === page ? 'aria-current="page"' : ""}>${n.label}</a></li>`
        ).join("")}
      </ul>
      <div class="nav-actions">
        <button class="cmdk" type="button" data-open-terminal aria-label="Open terminal (${isMac ? "Command" : "Control"} K)">
          ${ICONS.terminal.replace("<svg", '<svg width="14" height="14"')}<span class="label">${isMac ? "⌘" : "Ctrl"} K</span>
        </button>
        <a class="btn btn-sm btn-primary btn-resume" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">${ICONS.file} Résumé</a>
        <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
      </div>
    </nav>`;
  document.body.prepend(header);

  const skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#main";
  skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const btn = $(".menu-btn", header);
  const links = $("#nav-links", header);
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  });
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-row">
      <div>© ${new Date().getFullYear()} ${esc(PROFILE.name)} · Built from scratch, zero dependencies ·
        <a href="https://github.com/salman-khan03/Portfolio-one" target="_blank" rel="noopener">View source</a></div>
      <div class="footer-links">
        <a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a>
        <a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="mailto:${esc(PROFILE.email)}">Email</a>
        <a href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">Résumé</a>
        <span class="faint">Press <kbd>/</kbd> for the terminal</span>
      </div>
    </div>`;
  document.body.appendChild(footer);
}
