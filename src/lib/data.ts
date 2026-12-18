// ============================================================================
//  SITE DATA — the single source of truth for the whole portfolio.
//
//  Every page, the AI chatbot and the Job Fit Agent read from this file.
//  To add a project, copy the TEMPLATE block near the bottom of PROJECTS,
//  fill it in, and drop a thumbnail in /assets/projects/. Nothing else to edit.
//
//  Rule of thumb: only write things you can defend in an interview.
//  Leave a link as "" if it doesn't exist yet — the site hides empty buttons.
// ============================================================================

export type ProjectStatus = "live" | "complete" | "in-progress" | "planned";

export interface Profile {
  name: string; shortName: string; initials: string; title: string; tagline: string;
  roles: string[]; location: string; relocation: string; graduation: string; lookingFor: string;
  email: string; github: string; githubUser: string; linkedin: string; resume: string; siteUrl: string;
}
export interface ExperienceItem {
  type: "work" | "program" | "education" | "cert";
  role: string; org: string; period: string; location: string; points: string[]; tags: string[];
}
export interface Metric { label: string; value: string }
export interface Project {
  id: string; name: string; tagline: string; category: string; status: ProjectStatus; featured: boolean;
  year: string; thumbnail: string; summary: string; problem: string; built: string[]; metrics: Metric[];
  metricsNote: string; tests: number; stack: string[];
  links: { github: string; demo: string; video: string; caseStudy: string };
}
export interface Skill { name: string; projects: string[]; note?: string }
export interface SkillGroup { group: string; items: Skill[] }

export const PROFILE: Profile = {
  name: "Salman Aziz Khan",
  shortName: "Salman",
  initials: "SAK",
  title: "Software Engineer — Backend, Full-Stack & AI",
  tagline:
    "I build backend systems and AI products that show their work: tested, measured, and honest about what they know.",
  roles: ["Backend Engineer", "Full-Stack Engineer", "AI Engineer", "New Grad · May 2027"],
  location: "Houston, TX",
  relocation: "Open to relocation",
  graduation: "May 2027",
  lookingFor: "Full-time Software Engineer (New Grad 2027) — backend, full-stack, or AI engineering",
  email: "salmanazizkhan02@gmail.com",
  github: "https://github.com/salman-khan03",
  githubUser: "salman-khan03",
  linkedin: "https://www.linkedin.com/in/salman-khan03",
  // Put your PDF at this path (exact file name) — see README "Add your resume".
  resume: "/assets/resume/Salman_Aziz_Khan_Resume.pdf",
  // Your public URL (GitHub Pages). Change it if you deploy somewhere else.
  siteUrl: "https://salman-khan03.github.io/Portfolio-one/",
};

export const ABOUT = {
  intro: [
    "I'm a Computer Science senior at North American University in Houston, graduating in May 2027. I build backend-heavy, full-stack products — and lately, AI systems that have to be right, not just impressive.",
    "My projects share one habit: I measure them. Jarvis runs 100 tests at 98% branch coverage, Bayou ships with a 48-test suite, and my World Cup predictor only got good after I found and fixed a bug that inflated its scoring rates 4–5×. I'd rather show a number I can defend than a demo that only works once.",
    "I don't have a big-tech internship on my résumé yet, so this site is built to let my work speak instead: real repositories, real tests, and an AI agent you can point at your job description.",
  ],
  principles: [
    { title: "Evidence over vibes", text: "Every claim links to code, a test, or a measured result. If I can't show it, I don't say it." },
    { title: "Test what matters", text: "Failure paths get tests too: timeouts, bad input, rollbacks, tenancy leaks." },
    { title: "Ship, then measure", text: "A deployed, measured small thing beats an unfinished big one." },
    { title: "AI with guardrails", text: "Models write prose; deterministic code makes the decisions they can be wrong about." },
  ],
  currently: [
    "Building AI document intelligence for supply-chain files in the Extern × Pfizer externship",
    "Preparing for the AWS Certified Developer – Associate (DVA-C03) exam",
    "Starting Break Through Tech's Agentic AI program (Jan–May 2027)",
    "Designing my senior capstone: a multi-agent GitHub workflow system",
  ],
};

// ----------------------------------------------------------------------------
//  EXPERIENCE — newest first. type: "work" | "program" | "education" | "cert"
// ----------------------------------------------------------------------------
export const EXPERIENCE: ExperienceItem[] = [
  {
    type: "program",
    role: "AI Engineering Extern",
    org: "Extern × Pfizer",
    period: "Dec 2026 — Present",
    location: "Remote",
    points: [
      "Building an AI document intelligence system for pharmaceutical supply-chain files across a 10-week, 9-project externship.",
    ],
    tags: ["Python", "LLM APIs", "Document AI"],
  },
  {
    type: "program",
    role: "Agentic AI Program (incoming)",
    org: "Break Through Tech",
    period: "Jan 2027 — May 2027",
    location: "",
    points: ["Selected for Break Through Tech's agentic AI program for Spring 2027."],
    tags: ["AI Agents"],
  },
  {
    type: "work",
    role: "Tutor",
    org: "North American University",
    period: "Jan 2025 — Dec 2025",
    location: "Houston, TX",
    points: [
      "Tutored 150+ students across the year, about 10 hours a week.",
      "Explained technical concepts one-on-one and adapted explanations to each student's level.",
    ],
    tags: ["Communication", "Mentoring"],
  },
  {
    type: "education",
    role: "B.S. Computer Science",
    org: "North American University",
    period: "Expected May 2027",
    location: "Houston, TX",
    points: ["Senior capstone (2027): a multi-agent GitHub workflow system with evaluation and human-in-the-loop controls."],
    tags: ["Data Structures", "Algorithms", "Databases", "Software Engineering"],
  },
  {
    type: "cert",
    role: "AWS Certified Developer – Associate (DVA-C03)",
    org: "Amazon Web Services",
    period: "In progress",
    location: "",
    points: ["Studying the DVA-C03 exam guide: Lambda, API Gateway, DynamoDB, IAM, CI/CD and observability."],
    tags: ["AWS"],
  },
];

// ----------------------------------------------------------------------------
//  PROJECTS
//  status: "live" | "complete" | "in-progress" | "planned"
//  links: leave "" when it doesn't exist yet; the button is hidden automatically.
//  video: a YouTube URL (watch or youtu.be), a Loom URL, or a path to an .mp4 in assets/.
// ----------------------------------------------------------------------------
export const PROJECTS: Project[] = [
  {
    id: "jarvis",
    name: "Jarvis AI",
    tagline: "A personal AI agent with tool calling, memory, and production-grade tests",
    category: "AI Agent · Python",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "/assets/projects/jarvis.svg",
    summary:
      "Terminal AI assistant on the Groq API that streams answers, calls local tools (clock, exact arithmetic, long-term notes), and remembers facts between sessions.",
    problem:
      "Most hobby agents break on the unhappy path: truncated tool calls, invalid JSON, API errors, and runaway loops.",
    built: [
      "Streaming agent loop with tool dispatch and a round limit",
      "Explicit handling for every failure mode, with conversation history rolled back on error",
      "Strict mypy typing, Ruff, reproducible builds with uv, tag-driven release pipeline",
      "Test fakes that script the model's streamed chunks, so the suite never calls the real API",
    ],
    metrics: [
      { label: "Automated tests", value: "100" },
      { label: "Branch coverage", value: "98%" },
      { label: "Test suite runtime", value: "~3 s" },
    ],
    metricsNote: "",
    tests: 100,
    stack: ["Python", "LLM APIs", "Tool calling", "pytest", "mypy", "GitHub Actions", "Docker", "Vercel"],
    links: { github: "https://github.com/salman-khan03/Jarvis-Ai", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "bayou",
    name: "Bayou",
    tagline: "Houston real-estate intelligence: flood risk, AI leasing and deal flow",
    category: "Full-Stack · Geospatial",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "/assets/projects/bayou.svg",
    summary:
      "Four-module real-estate platform for the Houston area — FEMA flood-risk scoring, an AI leasing copilot, investor deal flow, and immersive listings.",
    problem:
      "Houston buyers and investors need flood risk next to every listing, but the data lives in FEMA geospatial files no consumer tool joins up.",
    built: [
      "PostGIS schema and a FEMA NFHL ingestion pipeline feeding a flood-risk scoring engine",
      "Hybrid semantic + spatial search (migrated from ChromaDB to pgvector in Supabase)",
      "FastAPI + Celery backend, Next.js + MapLibre frontend",
      "48-test suite",
    ],
    metrics: [
      { label: "Automated tests", value: "48" },
      { label: "Modules", value: "Risk · Agent · Signal · Showcase" },
    ],
    metricsNote: "",
    tests: 48,
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL", "PostGIS", "pgvector", "Supabase", "Next.js", "React", "MapLibre", "TypeScript"],
    links: { github: "", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "fifa",
    name: "World Cup 2026 Predictor",
    tagline: "ML match predictions and full-tournament Monte Carlo simulation",
    category: "ML · Full-Stack",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "/assets/projects/fifa.svg",
    summary:
      "Full-stack ML app predicting FIFA World Cup 2026 matches with Poisson regression and XGBoost, then simulating the whole tournament with Monte Carlo runs.",
    problem:
      "Naive goal models overestimate scoring; the first version produced expected-goal rates 4–5× too high.",
    built: [
      "FastAPI ML engine: Poisson regression + XGBoost, Monte Carlo tournament simulator",
      "Found and fixed a compounding bug (squad strength applied to both attack and defence) with Dixon-Coles normalization",
      "Next.js 14 frontend with Three.js animated players, Supabase auth, Stripe",
    ],
    metrics: [{ label: "Model fix", value: "λ corrected from 4–5× too high" }],
    metricsNote: "",
    tests: 0,
    stack: ["Python", "FastAPI", "XGBoost", "Monte Carlo simulation", "Next.js", "React", "TypeScript", "Three.js", "Supabase", "Stripe"],
    links: { github: "", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "capstone",
    name: "Agentic GitHub Workflow (Capstone)",
    tagline: "Issue → sandboxed fix → tests → evidence-backed PR, with a human approving the merge",
    category: "AI Agents · DevTools",
    status: "in-progress",
    featured: false,
    year: "2027",
    thumbnail: "/assets/projects/capstone.svg",
    summary:
      "Senior capstone: a multi-agent system that reproduces a GitHub issue in a sandbox, proposes a fix, runs the tests, and opens a pull request with evidence — never merging on its own.",
    problem: "Coding agents are useful only if their autonomy is bounded, observable, and measured.",
    built: [
      "Planned: planner, repo, sandbox and verifier agents with scoped permissions",
      "Planned: a benchmark of real bugs measuring fix rate, false-fix rate and cost against a single-agent baseline",
    ],
    metrics: [],
    metricsNote: "",
    tests: 0,
    stack: ["Python", "AI Agents", "LLM APIs", "GitHub Actions", "Docker", "FastAPI"],
    links: { github: "", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "portfolio",
    name: "This Portfolio",
    tagline: "Scroll-driven Next.js portfolio with a WebGL scene, a grounded AI chatbot and a Job Fit Agent",
    category: "Frontend · AI · WebGL",
    status: "live",
    featured: false,
    year: "2026",
    thumbnail: "/assets/projects/portfolio.svg",
    summary:
      "Next.js + TypeScript portfolio with scroll-driven GSAP animation, an always-on Three.js scene, an AI chatbot that answers only from this site's data, and an agent that maps a job description to evidence from my projects.",
    problem: "Recruiters spend seconds on a portfolio; the evidence has to come to them.",
    built: [
      "WebGL neural-network scene (React Three Fiber + custom shaders) that morphs into a globe and a data grid as you scroll",
      "Scroll choreography with GSAP ScrollTrigger and Lenis: pinned sections, a horizontal project reel, a self-assembling architecture diagram",
      "Grounded chatbot: in-browser BM25 retrieval, upgraded to an LLM through a Next.js route handler on Vercel",
      "Job Fit Agent: skill extraction, evidence matching, constraint checks and an outreach draft",
      "Data-validation script and unit tests run in GitHub Actions on every push",
    ],
    metrics: [],
    metricsNote: "",
    tests: 0,
    stack: ["TypeScript", "Next.js", "React", "Three.js", "GSAP", "LLM APIs", "RAG", "Vitest", "GitHub Actions", "Vercel"],
    links: { github: "https://github.com/salman-khan03/Portfolio-one", demo: "", video: "", caseStudy: "" },
  },

  /* ---------------------------------------------------------------------------
  TEMPLATE — copy this block (without the comment markers) above this comment.
  {
    id: "my-new-project",                 // unique, lowercase, no spaces
    name: "My New Project",
    tagline: "One line that says what it does",
    category: "Backend · AI",
    status: "live",                       // live | complete | in-progress | planned
    featured: false,                      // true = shown on the home page
    year: "2027",
    thumbnail: "/assets/projects/my-new-project.png",
    summary: "Two sentences: what it is and who it's for.",
    problem: "The problem it solves.",
    built: ["What you built #1", "What you built #2"],
    metrics: [{ label: "p95 latency", value: "120 ms" }],
    metricsNote: "",
    tests: 0,
    stack: ["Python", "FastAPI"],
    links: { github: "https://github.com/...", demo: "https://...", video: "https://youtu.be/...", caseStudy: "" },
  },
  --------------------------------------------------------------------------- */
];

// ----------------------------------------------------------------------------
//  SKILLS — each skill lists the project ids that prove it.
//  The Job Fit Agent and the chatbot use this as evidence.
// ----------------------------------------------------------------------------
export const SKILLS: SkillGroup[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", projects: ["jarvis", "bayou", "fifa"] },
      { name: "TypeScript", projects: ["portfolio", "bayou", "fifa"] },
      { name: "JavaScript", projects: ["portfolio"] },
      { name: "SQL", projects: ["bayou"] },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "FastAPI", projects: ["bayou", "fifa"] },
      { name: "REST APIs", projects: ["bayou"] },
      { name: "Celery", projects: ["bayou"] },
      { name: "Serverless", projects: ["portfolio", "jarvis"] },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", projects: ["portfolio", "fifa", "bayou"] },
      { name: "Next.js", projects: ["portfolio", "fifa", "bayou"] },
      { name: "Three.js", projects: ["portfolio", "fifa"] },
      { name: "GSAP & scroll animation", projects: ["portfolio"] },
      { name: "MapLibre", projects: ["bayou"] },
      { name: "HTML/CSS", projects: ["portfolio"] },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", projects: ["bayou"] },
      { name: "pgvector", projects: ["bayou"] },
      { name: "PostGIS", projects: ["bayou"] },
      { name: "Supabase", projects: ["bayou", "fifa"] },
      { name: "ChromaDB", projects: ["bayou"] },
    ],
  },
  {
    group: "AI & ML",
    items: [
      { name: "LLM APIs", projects: ["jarvis", "portfolio"] },
      { name: "AI Agents", projects: ["jarvis", "capstone", "portfolio"] },
      { name: "Tool calling", projects: ["jarvis"] },
      { name: "RAG", projects: ["portfolio"] },
      { name: "Vector search", projects: ["bayou"] },
      { name: "Machine Learning", projects: ["fifa"] },
      { name: "XGBoost", projects: ["fifa"] },
      { name: "Monte Carlo simulation", projects: ["fifa"] },
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      { name: "Docker", projects: ["jarvis"] },
      { name: "GitHub Actions", projects: ["jarvis", "portfolio"] },
      { name: "CI/CD", projects: ["jarvis", "portfolio"] },
      { name: "Vercel", projects: ["jarvis", "portfolio"] },
    ],
  },
  {
    group: "Quality & Security",
    items: [
      { name: "Automated testing", projects: ["jarvis", "bayou"] },
      { name: "pytest", projects: ["jarvis"] },
      { name: "Static typing (mypy strict)", projects: ["jarvis"] },
      { name: "Payments (Stripe)", projects: ["fifa"] },
    ],
  },
];

// Convenience exports
export const SITE = { PROFILE, ABOUT, EXPERIENCE, PROJECTS, SKILLS };

export function projectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function allSkills(): (Skill & { group: string })[] {
  return SKILLS.flatMap((g) => g.items.map((s) => ({ ...s, group: g.group })));
}
