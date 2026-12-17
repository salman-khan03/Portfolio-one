// Page renderers. Each HTML page has <body data-page="..."> and an empty <main id="main">.

import { PROFILE, ABOUT, EXPERIENCE, PROJECTS, SKILLS, projectById, allSkills } from "./data.js";
import { analyzeJob, SAMPLE_JD } from "./lib/fit.js";
import { $, $$, esc, ICONS, copyText, videoEmbed, observeReveal, reducedMotion } from "./ui/util.js";

const STATUS_LABEL = { live: "Live", complete: "Shipped", "in-progress": "In progress", planned: "Planned" };

// ---------------------------------------------------------------- shared bits
function socials() {
  return `
    <div class="hero-socials">
      <a class="icon-btn" href="${esc(PROFILE.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
      <a class="icon-btn" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
      <a class="icon-btn" href="mailto:${esc(PROFILE.email)}" aria-label="Email">${ICONS.mail}</a>
    </div>`;
}

function ctaButtons() {
  return `
    <a class="btn btn-primary" href="projects.html">View projects ${ICONS.arrow}</a>
    <a class="btn" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">${ICONS.file} Download résumé</a>
    <a class="btn" href="contact.html">${ICONS.mail} Contact me</a>`;
}

function projectCard(p) {
  const L = p.links;
  const buttons = [
    `<button class="btn btn-sm" type="button" data-case="${p.id}">${ICONS.book} Case study</button>`,
    L.github ? `<a class="btn btn-sm" href="${esc(L.github)}" target="_blank" rel="noopener">${ICONS.github} Code</a>` : `<span class="chip violet" title="Repository is private">Code on request</span>`,
    L.demo ? `<a class="btn btn-sm" href="${esc(L.demo)}" target="_blank" rel="noopener">${ICONS.external} Live demo</a>` : "",
    L.video ? `<button class="btn btn-sm" type="button" data-video="${p.id}">${ICONS.play} Video</button>` : "",
  ].join("");
  const metrics = p.metrics.slice(0, 2).map((m) => `<span class="metric-pill"><b>${esc(m.value)}</b> ${esc(m.label)}</span>`).join("");
  return `
    <article class="panel project-card reveal" id="card-${p.id}" data-cat="${esc(p.category + " " + p.stack.join(" ") + " " + p.status)}">
      <div class="thumb">
        <img src="${esc(p.thumbnail)}" alt="${esc(p.name)} thumbnail" loading="lazy" width="800" height="450" />
        <span class="status ${p.status} ${p.status === "in-progress" ? "pulse" : ""}">${STATUS_LABEL[p.status] || p.status}</span>
        ${L.video ? `<span class="play">${ICONS.play.replace("<svg", '<svg width="12" height="12"')} Video</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-cat">${esc(p.category)} · ${esc(p.year)}</div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.tagline)}</p>
        ${metrics ? `<div class="card-metrics">${metrics}</div>` : ""}
        <div class="chips">${p.stack.slice(0, 6).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}${p.stack.length > 6 ? `<span class="chip">+${p.stack.length - 6}</span>` : ""}</div>
        <div class="card-actions">${buttons}</div>
      </div>
    </article>`;
}

function mountProjectModal() {
  if ($("#project-modal")) return;
  const m = document.createElement("div");
  m.className = "modal";
  m.id = "project-modal";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-dialog"><button class="modal-close" data-close aria-label="Close">✕</button><div class="modal-body"></div></div>`;
  document.body.appendChild(m);
  m.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && m.classList.contains("open") && closeModal());
}

let lastFocus = null;
function closeModal() {
  const m = $("#project-modal");
  m.classList.remove("open");
  $(".modal-body", m).innerHTML = "";
  document.body.style.overflow = "";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  lastFocus?.focus?.();
}

export function openProject(id, { video = false } = {}) {
  const p = projectById(id);
  if (!p) return;
  mountProjectModal();
  lastFocus = document.activeElement;
  const m = $("#project-modal");
  const L = p.links;
  const media = video && L.video ? videoEmbed(L.video, p.name) : "";
  const links = [
    L.github ? `<a class="btn btn-sm" href="${esc(L.github)}" target="_blank" rel="noopener">${ICONS.github} Source code</a>` : `<span class="chip violet">Source available on request</span>`,
    L.demo ? `<a class="btn btn-sm btn-primary" href="${esc(L.demo)}" target="_blank" rel="noopener">${ICONS.external} Live demo</a>` : "",
    L.video && !video ? `<button class="btn btn-sm" type="button" data-video="${p.id}">${ICONS.play} Watch video</button>` : "",
    L.caseStudy ? `<a class="btn btn-sm" href="${esc(L.caseStudy)}" target="_blank" rel="noopener">${ICONS.book} Full write-up</a>` : "",
  ].join("");
  $(".modal-body", m).innerHTML = `
    <div class="modal-media">${media || `<img src="${esc(p.thumbnail)}" alt="${esc(p.name)}" />`}</div>
    <div class="modal-content">
      <div class="card-cat">${esc(p.category)} · ${esc(p.year)} · <span class="status ${p.status}">${STATUS_LABEL[p.status]}</span></div>
      <h2>${esc(p.name)}</h2>
      <p class="lead">${esc(p.summary)}</p>
      <div class="card-actions">${links}</div>
      <div class="case-grid">
        <div><h4>The problem</h4><p class="muted">${esc(p.problem)}</p>
          <h4 style="margin-top:1.2rem">What I built</h4><ul class="case-list">${p.built.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div>
          ${p.metrics.length ? `<h4>Results</h4><div class="metric-table">${p.metrics.map((x) => `<div class="metric-row"><span>${esc(x.label)}</span><b>${esc(x.value)}</b></div>`).join("")}</div>${p.metricsNote ? `<p class="disclaimer">${esc(p.metricsNote)}</p>` : ""}` : ""}
          <h4 style="margin-top:1.2rem">Tech stack</h4><div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
        </div>
      </div>
    </div>`;
  m.classList.add("open");
  document.body.style.overflow = "hidden";
  $(".modal-close", m).focus();
  if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
}

function wireProjectButtons(root = document) {
  root.addEventListener("click", (e) => {
    const c = e.target.closest("[data-case]");
    const v = e.target.closest("[data-video]");
    if (c) openProject(c.dataset.case);
    if (v) openProject(v.dataset.video, { video: true });
  });
}

function skillsGrid() {
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p.name]));
  return `<div class="skills-grid">${SKILLS.map(
    (g) => `
    <div class="panel panel-pad skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <div class="skill-list">${g.items
        .map(
          (s) => `<span class="skill" tabindex="0">${esc(s.name)}<span class="count">${s.projects.length}</span>
            <span class="skill-tip">Proven in: ${s.projects.map((id) => esc(byId[id] || id)).join(", ")}${s.note ? `<br><em>${esc(s.note)}</em>` : ""}</span></span>`
        )
        .join("")}</div>
    </div>`
  ).join("")}</div>`;
}

function typeRoles(el) {
  const roles = PROFILE.roles;
  if (reducedMotion()) {
    el.textContent = roles[0];
    return;
  }
  let r = 0, i = 0, del = false;
  const tick = () => {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (!del && i < word.length) i++;
    else if (!del) { del = true; return setTimeout(tick, 1600); }
    else if (i > 0) i--;
    else { del = false; r = (r + 1) % roles.length; }
    setTimeout(tick, del ? 35 : 70);
  };
  tick();
}

function typeLine(el, text) {
  if (reducedMotion()) { el.innerHTML = `<span class="prompt">$</span> ${esc(text)}`; return; }
  let i = 0;
  const step = () => {
    el.innerHTML = `<span class="prompt">$</span> ${esc(text.slice(0, i))}<span class="cursor"></span>`;
    if (i++ < text.length) setTimeout(step, 45);
  };
  step();
}

async function liveGitHub(el) {
  try {
    const res = await fetch(`https://api.github.com/users/${PROFILE.githubUser}`, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error();
    const u = await res.json();
    el.querySelector(".stat-value").textContent = u.public_repos;
    el.querySelector(".stat-label").textContent = "public GitHub repos (live)";
  } catch {
    el.querySelector(".stat-value").textContent = PROJECTS.filter((p) => p.links.github).length;
    el.querySelector(".stat-label").textContent = "open-source repos";
  }
}

// ---------------------------------------------------------------- HOME
function home(main) {
  const featured = PROJECTS.filter((p) => p.featured);
  const totalTests = PROJECTS.reduce((s, p) => s + (p.tests || 0), 0);
  const testedProjects = PROJECTS.filter((p) => p.tests).length;
  const shipped = PROJECTS.filter((p) => p.status === "complete" || p.status === "live").length;
  main.innerHTML = `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="hero-terminal-line" id="hero-line"></div>
          <h1><span class="name-line">${esc(PROFILE.name.split(" ").slice(0, -1).join(" "))}</span><span class="name-line gradient-text">${esc(PROFILE.name.split(" ").slice(-1)[0])}</span></h1>
          <div class="hero-role">I'm a <span class="typed" id="typed"></span><span class="cursor"></span></div>
          <p class="lead">${esc(PROFILE.tagline)}</p>
          <div class="hero-ctas">${ctaButtons()}</div>
          ${socials()}
        </div>
        <aside class="panel mission" aria-label="Quick facts for recruiters">
          <div class="mission-top"><span class="dots"><i></i><i></i><i></i></span><span>mission-control.status</span></div>
          <div class="orbit-wrap" aria-hidden="true">
            <div class="orbit o2"><span class="sat">Python</span><span class="sat s2">TypeScript</span><span class="sat s3">AWS</span></div>
            <div class="orbit o1"><span class="sat">AI</span><span class="sat s2">SQL</span></div>
            <div class="planet"></div>
          </div>
          <div class="mission-rows">
            <div class="mission-row"><span>Status</span><span class="status live pulse">Open to work</span></div>
            <div class="mission-row"><span>Role</span><span>SWE · New Grad ${esc(PROFILE.graduation.split(" ").pop())}</span></div>
            <div class="mission-row"><span>Focus</span><span>Backend · Full-stack · AI</span></div>
            <div class="mission-row"><span>Graduates</span><span>${esc(PROFILE.graduation)}</span></div>
            <div class="mission-row"><span>Base</span><span>${esc(PROFILE.location)} · relocating OK</span></div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section-tight">
      <div class="container stats">
        <div class="panel stat reveal"><div class="stat-value gradient-text">${shipped}</div><div class="stat-label">projects shipped</div></div>
        <div class="panel stat reveal"><div class="stat-value gradient-text">${totalTests}</div><div class="stat-label">automated tests across ${testedProjects} projects</div></div>
        <div class="panel stat reveal"><div class="stat-value gradient-text">${allSkills().length}</div><div class="stat-label">skills, each linked to a project</div></div>
        <div class="panel stat reveal" id="gh-stat"><div class="stat-value gradient-text">—</div><div class="stat-label">public GitHub repos</div></div>
      </div>
    </section>

    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Featured work</div><h2>Things I've built and measured</h2>
          <p class="lead">Each project links to its code, its tests, and the numbers behind it.</p></div>
        <div class="projects-grid">${featured.map(projectCard).join("")}</div>
        <div style="margin-top:2rem" class="reveal"><a class="btn" href="projects.html">See all ${PROJECTS.length} projects ${ICONS.arrow}</a></div>
      </div>
    </section>

    <section>
      <div class="container agent-grid">
        <div class="reveal">
          <div class="eyebrow">For recruiters</div>
          <h2>Paste your job description. <span class="gradient-text">My agent checks the fit.</span></h2>
          <p class="lead">The Job Fit Agent reads your role, maps each requirement to evidence in my projects, flags honest gaps, and drafts an outreach message, all in your browser.</p>
          <div class="hero-ctas"><a class="btn btn-primary" href="agent.html">${ICONS.spark} Try the Job Fit Agent</a>
          <button class="btn" type="button" id="ask-ai">${ICONS.bot} Ask my AI a question</button></div>
        </div>
        <div class="panel panel-pad reveal">
          <ol class="agent-steps">
            ${["Parse job description", "Extract requirements", "Match against skill graph", "Gather project evidence", "Check role constraints", "Draft outreach message"]
              .map((s, i) => `<li class="agent-step done"><span class="ico"><span>${i + 1}</span></span><div><b>${s}</b><small>deterministic · cited · instant</small></div></li>`)
              .join("")}
          </ol>
        </div>
      </div>
    </section>

    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Skills</div><h2>Every skill is backed by a project</h2>
          <p class="lead">Hover or focus a skill to see where I've used it. The number is how many projects prove it.</p></div>
        ${skillsGrid()}
      </div>
    </section>

    <section>
      <div class="container"><div class="panel cta-band reveal">
        <h2>Let's build something reliable.</h2>
        <p class="lead" style="margin-inline:auto">I'm looking for a ${esc(PROFILE.lookingFor.toLowerCase())}.</p>
        <div class="hero-ctas">${ctaButtons()}</div>
      </div></div>
    </section>`;

  typeLine($("#hero-line"), "whoami --role=software-engineer");
  typeRoles($("#typed"));
  liveGitHub($("#gh-stat"));
  $("#ask-ai").addEventListener("click", () => window.dispatchEvent(new CustomEvent("open-chat", { detail: "Why should we hire him?" })));
  wireProjectButtons(main);
}

// ---------------------------------------------------------------- ABOUT
function about(main) {
  main.innerHTML = `
    <section>
      <div class="container about-grid">
        <div class="reveal">
          <div class="eyebrow">About me</div>
          <h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">Engineer who <span class="gradient-text">shows the work.</span></h1>
          ${ABOUT.intro.map((p) => `<p class="lead">${esc(p)}</p>`).join("")}
          <div class="hero-ctas">${ctaButtons()}</div>
        </div>
        <aside class="panel panel-pad reveal">
          <div class="avatar" aria-hidden="true">${esc(PROFILE.initials)}</div>
          <h3>${esc(PROFILE.name)}</h3>
          <p class="muted">${esc(PROFILE.title)}</p>
          <ul class="fact-list">
            <li><b>Education</b> B.S. Computer Science, North American University</li>
            <li><b>Graduating</b> ${esc(PROFILE.graduation)}</li>
            <li><b>Based in</b> ${esc(PROFILE.location)} · ${esc(PROFILE.relocation)}</li>
            <li><b>Looking for</b> ${esc(PROFILE.lookingFor)}</li>
            <li><b>Email</b> <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></li>
          </ul>
          <div style="margin-top:1.2rem">${socials()}</div>
        </aside>
      </div>
    </section>
    <section class="section-tight">
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">How I work</div><h2>Principles</h2></div>
        <div class="principles">${ABOUT.principles.map((p) => `<div class="panel principle reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div>
      </div>
    </section>
    <section class="section-tight">
      <div class="container panel panel-pad reveal">
        <div class="eyebrow">Right now</div><h2 style="font-size:1.6rem">Currently</h2>
        <ul class="now-list">${ABOUT.currently.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
    </section>
    <section id="skills">
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Skills & expertise</div><h2>What I work with</h2>
        <p class="lead">Grouped by area. Each skill shows the projects that prove it.</p></div>
        ${skillsGrid()}
      </div>
    </section>`;
}

// ---------------------------------------------------------------- EXPERIENCE
function experience(main) {
  const TYPE = { work: "Work", program: "Program", education: "Education", cert: "Certification" };
  const engineering = PROJECTS.filter((p) => p.status === "complete" || p.status === "live");
  main.innerHTML = `
    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Experience</div><h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">Where I've been <span class="gradient-text">building.</span></h1>
          <p class="lead">Work, programs, education and certifications. Most of my engineering experience is in shipped projects, listed below the timeline with their evidence.</p></div>
        <div class="timeline">
          ${EXPERIENCE.map(
            (e) => `
            <article class="panel tl-item ${e.type} reveal">
              <div class="tl-type">${TYPE[e.type] || e.type}</div>
              <div class="tl-head"><h3>${esc(e.role)}</h3><span class="tl-period">${esc(e.period)}</span></div>
              <div class="tl-org">${esc(e.org)}${e.location ? ` <span class="faint">· ${esc(e.location)}</span>` : ""}</div>
              <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              <div class="chips">${e.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            </article>`
          ).join("")}
        </div>
      </div>
    </section>
    <section class="section-tight">
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Engineering experience</div><h2>Shipped projects</h2>
          <p class="lead">Production-style systems I designed, built and tested end to end.</p></div>
        <div class="timeline">
          ${engineering
            .map(
              (p) => `
            <article class="panel tl-item reveal">
              <div class="tl-type">Project · ${esc(p.category)}</div>
              <div class="tl-head"><h3>${esc(p.name)}</h3><span class="tl-period">${esc(p.year)}</span></div>
              <ul>${p.built.slice(0, 3).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              <div class="card-actions"><button class="btn btn-sm" type="button" data-case="${p.id}">${ICONS.book} Case study</button>
              ${p.links.github ? `<a class="btn btn-sm" href="${esc(p.links.github)}" target="_blank" rel="noopener">${ICONS.github} Code</a>` : ""}</div>
            </article>`
            )
            .join("")}
        </div>
      </div>
    </section>`;
  wireProjectButtons(main);
}

// ---------------------------------------------------------------- PROJECTS
function projects(main) {
  const FILTERS = [
    { id: "all", label: "All", test: () => true },
    { id: "ai", label: "AI & Agents", test: (p) => /ai|agent|rag|llm|ml/i.test(p.category + p.stack.join(" ")) },
    { id: "backend", label: "Backend", test: (p) => /backend|fastapi|spring|express|node/i.test(p.category + p.stack.join(" ")) },
    { id: "fullstack", label: "Full-Stack", test: (p) => /full-stack|next\.js|react/i.test(p.category + p.stack.join(" ")) },
    { id: "data", label: "Data", test: (p) => /postgres|data|vector|postgis/i.test(p.category + p.stack.join(" ")) },
    { id: "wip", label: "In progress", test: (p) => p.status === "in-progress" || p.status === "planned" },
  ];
  main.innerHTML = `
    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Projects</div><h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">Mission <span class="gradient-text">log.</span></h1>
          <p class="lead">${PROJECTS.length} projects with code, live demos, videos and case studies. Open a card for the problem, what I built, and the results.</p></div>
        <div class="filters" role="toolbar" aria-label="Filter projects">
          ${FILTERS.map((f, i) => `<button class="filter-btn" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`).join("")}
          <input class="search" type="search" placeholder="Search projects or tech (e.g. pgvector)" aria-label="Search projects" />
        </div>
        <div class="projects-grid" id="grid"></div>
      </div>
    </section>`;
  const grid = $("#grid");
  let active = "all";
  let q = "";
  const render = () => {
    const f = FILTERS.find((x) => x.id === active);
    const list = PROJECTS.filter((p) => f.test(p)).filter((p) =>
      !q || `${p.name} ${p.tagline} ${p.summary} ${p.stack.join(" ")} ${p.category}`.toLowerCase().includes(q)
    );
    grid.innerHTML = list.length ? list.map(projectCard).join("") : `<div class="panel empty-state">No projects match “${esc(q)}”.</div>`;
    observeReveal(grid);
  };
  $(".filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    active = b.dataset.filter;
    $$(".filter-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });
  $(".search").addEventListener("input", (e) => {
    q = e.target.value.trim().toLowerCase();
    render();
  });
  render();
  wireProjectButtons(main);
  const openFromHash = () => {
    const id = location.hash.slice(1);
    if (id && projectById(id)) openProject(id);
  };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}

// ---------------------------------------------------------------- AGENT
function agent(main) {
  main.innerHTML = `
    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Job Fit Agent</div>
          <h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">Is Salman a fit for <span class="gradient-text">your role?</span></h1>
          <p class="lead">Paste a job description. The agent extracts each requirement, matches it to evidence in my projects, flags gaps honestly, checks seniority and degree constraints, and drafts an outreach message. Everything runs in your browser, and the job description never leaves this page.</p></div>
        <div class="agent-grid">
          <div class="panel panel-pad reveal">
            <label for="jd" class="eyebrow" style="margin-bottom:.6rem">Job description</label>
            <textarea id="jd" class="jd-input" placeholder="Paste the full job description here…"></textarea>
            <div class="hero-ctas" style="margin:1rem 0 0">
              <button class="btn btn-primary" type="button" id="run">${ICONS.spark} Run agent</button>
              <button class="btn" type="button" id="sample">Load a sample JD</button>
              <button class="btn btn-ghost" type="button" id="clear">Clear</button>
            </div>
          </div>
          <div class="panel panel-pad reveal" id="agent-out" aria-live="polite">
            <h3>Agent trace</h3>
            <ol class="agent-steps" id="steps">
              ${["Parse job description", "Extract requirements", "Match against skill graph", "Gather project evidence", "Check role constraints", "Draft outreach message"]
                .map((s, i) => `<li class="agent-step"><span class="ico"><span>${i + 1}</span></span><div><b>${s}</b><small>waiting…</small></div></li>`)
                .join("")}
            </ol>
            <div id="results"></div>
          </div>
        </div>
      </div>
    </section>`;

  const jd = $("#jd");
  $("#sample").addEventListener("click", () => { jd.value = SAMPLE_JD; jd.focus(); });
  $("#clear").addEventListener("click", () => { jd.value = ""; $("#results").innerHTML = ""; resetSteps(); });

  function resetSteps() {
    $$("#steps .agent-step").forEach((li) => { li.className = "agent-step"; $("small", li).textContent = "waiting…"; });
  }

  $("#run").addEventListener("click", async () => {
    const text = jd.value.trim();
    if (text.split(/\s+/).length < 8) {
      $("#results").innerHTML = `<div class="note warn" style="margin-top:1rem">Paste a fuller job description (or load the sample) so the agent has requirements to read.</div>`;
      return;
    }
    const btn = $("#run");
    btn.disabled = true;
    const r = analyzeJob(text);
    resetSteps();
    $("#results").innerHTML = "";
    const lis = $$("#steps .agent-step");
    const delay = reducedMotion() ? 0 : 380;
    for (let i = 0; i < lis.length; i++) {
      lis[i].classList.add("active");
      $("small", lis[i]).textContent = "running…";
      await new Promise((res) => setTimeout(res, delay));
      lis[i].classList.remove("active");
      lis[i].classList.add("done");
      $("small", lis[i]).textContent = r.steps[i].detail;
    }
    renderResults(r);
    btn.disabled = false;
  });

  function renderResults(r) {
    const subject = encodeURIComponent("Opportunity for you — from your portfolio");
    const body = encodeURIComponent(`Hi Salman,\n\nI ran your Job Fit Agent on our role (${r.coverage}% skill coverage). I'd like to talk.\n\n`);
    $("#results").innerHTML = `
      <div class="result-section">
        <div class="result-head">
          <div class="score-ring" style="--p:${r.coverage}"><div><b>${r.coverage}%</b><small>coverage</small></div></div>
          <div><h3 style="margin:0">${esc(r.verdict)}</h3>
            <p class="muted" style="margin:.3rem 0 0">${r.matched.length} of ${r.total} requirements are backed by project evidence.</p></div>
        </div>
      </div>
      ${r.constraints.length ? `<div class="result-section"><h4>Role constraints</h4><div class="match-list">${r.constraints.map((c) => `<div class="note ${c.kind}">${c.kind === "warn" ? "⚠" : "✓"} ${esc(c.text)}</div>`).join("")}</div></div>` : ""}
      ${r.matched.length ? `<div class="result-section"><h4>Matched with evidence</h4><div class="match-list">${r.matched
        .map((m) => `<div class="match-item"><span>✓ ${esc(m.label)}</span><span class="ev">${m.projects.map((id) => `<a href="projects.html#${id}">${esc(projectById(id)?.name || id)}</a>`).join(", ")}${m.note ? `<br>${esc(m.note)}` : ""}</span></div>`)
        .join("")}</div></div>` : ""}
      ${r.missing.length ? `<div class="result-section"><h4>Not yet shown in a project</h4><div class="match-list">${r.missing.map((m) => `<div class="match-item gap"><span>○ ${esc(m)}</span><span class="ev">ramp-up area</span></div>`).join("")}</div></div>` : ""}
      <div class="result-section"><h4>Draft outreach</h4><div class="pitch" id="pitch">${esc(r.pitch)}</div>
        <div class="card-actions" style="margin-top:.8rem">
          <button class="btn btn-sm" type="button" id="copy-pitch">${ICONS.copy} Copy</button>
          <a class="btn btn-sm btn-primary" href="mailto:${esc(PROFILE.email)}?subject=${subject}&body=${body}">${ICONS.mail} Email Salman about this role</a>
        </div></div>
      <p class="disclaimer">Coverage is keyword-level matching against a published skill graph, not a hiring prediction. Gaps are listed, not hidden.</p>`;
    $("#copy-pitch").addEventListener("click", () => copyText(r.pitch, "Outreach draft copied"));
  }
}

// ---------------------------------------------------------------- CONTACT
function contact(main) {
  main.innerHTML = `
    <section>
      <div class="container">
        <div class="section-head reveal"><div class="eyebrow">Contact</div>
          <h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">Open a <span class="gradient-text">channel.</span></h1>
          <p class="lead">Hiring for a ${esc(PROFILE.graduation)} new-grad role, want to talk through a project, or have a referral in mind? I'd love to hear from you.</p></div>
        <div class="contact-grid">
          <div style="display:grid;gap:.8rem;align-content:start">
            <button class="panel contact-card reveal" type="button" id="copy-email" style="text-align:left;cursor:pointer">
              <span class="icon-btn">${ICONS.mail}</span><span><b>${esc(PROFILE.email)}</b><small>Click to copy</small></span></button>
            <a class="panel contact-card reveal" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener"><span class="icon-btn">${ICONS.linkedin}</span><span><b>LinkedIn</b><small>linkedin.com/in/${esc(PROFILE.linkedin.split("/in/")[1] || "")}</small></span></a>
            <a class="panel contact-card reveal" href="${esc(PROFILE.github)}" target="_blank" rel="noopener"><span class="icon-btn">${ICONS.github}</span><span><b>GitHub</b><small>github.com/${esc(PROFILE.githubUser)}</small></span></a>
            <a class="panel contact-card reveal" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener"><span class="icon-btn">${ICONS.file}</span><span><b>Résumé (PDF)</b><small>Download</small></span></a>
            <div class="panel contact-card reveal"><span class="icon-btn">${ICONS.map}</span><span><b>${esc(PROFILE.location)}</b><small>${esc(PROFILE.relocation)}</small></span></div>
          </div>
          <form class="panel panel-pad form reveal" id="contact-form">
            <div class="field"><label for="c-name">Your name</label><input id="c-name" required autocomplete="name" /></div>
            <div class="field"><label for="c-email">Your email</label><input id="c-email" type="email" required autocomplete="email" /></div>
            <div class="field"><label for="c-reason">Reason</label>
              <select id="c-reason"><option>Full-time role (New Grad ${esc(PROFILE.graduation.split(" ").pop())})</option><option>Interview request</option><option>Referral</option><option>Project collaboration</option><option>Just saying hi</option></select></div>
            <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
            <button class="btn btn-primary" type="submit">${ICONS.send} Send message</button>
            <p class="disclaimer" style="margin:0">Opens your email app with the message filled in. No data is stored on this site.</p>
          </form>
        </div>
      </div>
    </section>`;
  $("#copy-email").addEventListener("click", () => copyText(PROFILE.email, "Email address copied"));
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#c-name").value.trim();
    const from = $("#c-email").value.trim();
    const reason = $("#c-reason").value;
    const msg = $("#c-msg").value.trim();
    const subject = encodeURIComponent(`${reason} — from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${from})`);
    location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  });
}

// ---------------------------------------------------------------- 404
function notFound(main) {
  main.innerHTML = `
    <section class="lost"><div class="container">
      <div class="eyebrow" style="justify-content:center">Signal lost</div>
      <h1 class="gradient-text">404</h1>
      <p class="lead" style="margin-inline:auto">This page drifted out of orbit. Let's get you back to mission control.</p>
      <div class="hero-ctas" style="justify-content:center"><a class="btn btn-primary" href="index.html">Return home</a><a class="btn" href="projects.html">View projects</a></div>
    </div></section>`;
}

export const PAGES = { home, about, experience, projects, agent, contact, "404": notFound };
