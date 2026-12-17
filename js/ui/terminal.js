// Mission-control terminal: open with Ctrl/⌘ + K or "/". Type `help`.

import { PROFILE, PROJECTS, SKILLS, EXPERIENCE } from "../data.js";
import { $, esc } from "./util.js";

const PAGES = { home: "index.html", about: "about.html", experience: "experience.html", projects: "projects.html", agent: "agent.html", contact: "contact.html" };

export function mountTerminal() {
  const el = document.createElement("div");
  el.className = "terminal";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Terminal");
  el.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="terminal-window">
      <div class="terminal-bar"><span class="dots"><i></i><i></i><i></i></span><span>salman@mission-control: ~</span><span style="margin-left:auto">esc to close</span></div>
      <div class="terminal-out" aria-live="polite"></div>
      <form class="terminal-in"><span class="prompt">visitor@sak:~$</span><input aria-label="Command" autocomplete="off" spellcheck="false" /></form>
    </div>`;
  document.body.appendChild(el);
  const out = $(".terminal-out", el);
  const input = $("input", el);
  const past = [];
  let idx = 0;
  let greeted = false;

  const print = (html) => {
    out.insertAdjacentHTML("beforeend", html + "\n");
    out.scrollTop = out.scrollHeight;
  };

  const go = (href) => {
    print(`<span class="dim">→ opening ${esc(href)}</span>`);
    setTimeout(() => (location.href = href), 250);
  };

  const COMMANDS = {
    help: () =>
      print(
        [
          `<span class="hl">Available commands</span>`,
          `  whoami            who is Salman`,
          `  projects          list projects        open &lt;id&gt;   open one`,
          `  skills            skills by area`,
          `  experience        experience timeline`,
          `  goto &lt;page&gt;       home | about | experience | projects | agent | contact`,
          `  resume            open résumé          github | linkedin | email`,
          `  ask &lt;question&gt;    ask the AI assistant`,
          `  fit               open the Job Fit Agent`,
          `  clear             clear the screen     exit   close`,
        ].join("\n")
      ),
    whoami: () =>
      print(`<span class="ok">${esc(PROFILE.name)}</span> — ${esc(PROFILE.title)}\n${esc(PROFILE.tagline)}\nGraduating ${esc(PROFILE.graduation)} · ${esc(PROFILE.location)} · ${esc(PROFILE.relocation)}`),
    projects: () =>
      print(PROJECTS.map((p) => `  <span class="hl">${p.id.padEnd(11)}</span> ${esc(p.name)} <span class="dim">— ${esc(p.status)}</span>`).join("\n") + `\n<span class="dim">type: open &lt;id&gt;</span>`),
    open: (arg) => {
      const p = PROJECTS.find((x) => x.id === arg || x.name.toLowerCase().startsWith((arg || "").toLowerCase()));
      if (!arg || !p) return print(`usage: open &lt;id&gt; — try 'projects'`);
      go(`projects.html#${p.id}`);
    },
    skills: () => print(SKILLS.map((g) => `<span class="hl">${esc(g.group)}</span>: ${g.items.map((s) => esc(s.name)).join(", ")}`).join("\n")),
    experience: () => print(EXPERIENCE.map((e) => `  <span class="hl">${esc(e.period)}</span>  ${esc(e.role)} · ${esc(e.org)}`).join("\n")),
    goto: (arg) => (PAGES[arg] ? go(PAGES[arg]) : print(`unknown page. pages: ${Object.keys(PAGES).join(", ")}`)),
    cd: (arg) => COMMANDS.goto((arg || "home").replace(/^\.?\//, "")),
    resume: () => window.open(PROFILE.resume, "_blank", "noopener"),
    github: () => window.open(PROFILE.github, "_blank", "noopener"),
    linkedin: () => window.open(PROFILE.linkedin, "_blank", "noopener"),
    email: () => (location.href = `mailto:${PROFILE.email}`),
    contact: () => go("contact.html"),
    fit: () => go("agent.html"),
    ask: (arg) => {
      if (!arg) return print("usage: ask &lt;question&gt;");
      close();
      window.dispatchEvent(new CustomEvent("open-chat", { detail: arg }));
    },
    ls: () => print(Object.keys(PAGES).map((p) => `${p}/`).join("  ")),
    sudo: (arg) =>
      /hire/.test(arg || "")
        ? print(`<span class="ok">[sudo] permission granted.</span> Great choice. Sending you to the contact page…`) || setTimeout(() => (location.href = "contact.html"), 900)
        : print("sudo: nice try 🙂 — try 'sudo hire salman'"),
    clear: () => (out.innerHTML = ""),
    exit: () => close(),
  };

  function run(line) {
    const raw = line.trim();
    if (!raw) return;
    print(`<span class="ok">visitor@sak:~$</span> ${esc(raw)}`);
    past.push(raw);
    idx = past.length;
    const [cmd, ...rest] = raw.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    if (fn) fn(rest.join(" "));
    else print(`command not found: ${esc(cmd)} — type <span class="hl">help</span>`);
  }

  function openT() {
    el.classList.add("open");
    if (!greeted) {
      print(`<span class="ok">Welcome aboard, visitor.</span> Type <span class="hl">help</span> to see commands.`);
      greeted = true;
    }
    setTimeout(() => input.focus(), 30);
  }
  function close() {
    el.classList.remove("open");
  }

  $("form", el).addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && idx > 0) input.value = past[--idx];
    else if (e.key === "ArrowDown") input.value = idx < past.length - 1 ? past[++idx] : ((idx = past.length), "");
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(COMMANDS).find((c) => c.startsWith(input.value));
      if (m) input.value = m + " ";
    }
  });
  el.addEventListener("click", (e) => e.target.matches("[data-close]") && close());
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      el.classList.contains("open") ? close() : openT();
    } else if (e.key === "/" && !typing) {
      e.preventDefault();
      openT();
    } else if (e.key === "Escape" && el.classList.contains("open")) close();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-terminal]")) openT();
  });
}
