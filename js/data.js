// ============================================================================
//  SITE DATA — the single source of truth for the whole portfolio.
//
//  Every page, the AI chatbot and the Job Fit Agent read from this file.
//  To add a project, copy the TEMPLATE block near the bottom of PROJECTS,
//  fill it in, and drop a thumbnail in assets/projects/. Nothing else to edit.
//
//  Rule of thumb: only write things you can defend in an interview.
//  Leave a link as "" if it doesn't exist yet — the site hides empty buttons.
// ============================================================================

export const PROFILE = {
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
  resume: "assets/resume/Salman_Aziz_Khan_Resume.pdf",
  // Your public URL (GitHub Pages). Change it if you deploy somewhere else.
  siteUrl: "https://salman-khan03.github.io/Portfolio-one/",
};

export const ABOUT = {
  intro: [
    "I'm a Computer Science senior at North American University in Houston, graduating in May 2027. I build backend-heavy, full-stack products — and lately, AI systems that have to be right, not just impressive.",
    "My projects share one habit: I measure them. DevScout ships with a ranking evaluation harness, Jarvis runs 100 tests at 98% branch coverage, and RoleRadar refuses to let an AI write a sentence it can't cite. I'd rather show a number I can defend than a demo that only works once.",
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
export const EXPERIENCE = [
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
export const PROJECTS = [
  {
    id: "devscout",
    name: "DevScout",
    tagline: "Developer talent intelligence — find engineers by the work they've shipped",
    category: "Full-Stack · AI Search",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "assets/projects/devscout.svg",
    summary:
      "Multi-tenant SaaS that ranks GitHub developers for recruiters using hybrid vector + lexical + signal ranking, with a checkable evidence trail behind every result.",
    problem:
      "Keyword search fails when recruiters describe the work instead of the stack (\"async runtime contributor\" vs \"Rust\"), and generated AI summaries about people can't be verified.",
    built: [
      "Three rankers (pgvector embeddings, Postgres tsvector, activity signal) fused with reciprocal rank fusion",
      "An evaluation harness scoring every ranking mode against 18 labelled queries (P@10, R@50, MRR, nDCG@10)",
      "Tenant isolation enforced twice: query predicates plus Postgres row-level security",
      "Stripe billing, RBAC, a shared candidate pipeline, Prometheus metrics",
    ],
    metrics: [
      { label: "nDCG@10 (hybrid vs lexical)", value: "0.822 vs 0.509" },
      { label: "Automated tests", value: "58" },
      { label: "Queries with zero results (hybrid)", value: "0 of 18" },
    ],
    metricsNote: "Measured on synthetic, labelled demo data — compares ranking modes, not real-world precision.",
    tests: 58,
    stack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "pgvector", "Redis", "Stripe", "Prometheus", "Vitest", "Docker"],
    links: { github: "https://github.com/salman-khan03/DevScout", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "roleradar",
    name: "RoleRadar (JobEngine)",
    tagline: "Evidence-grounded AI job intelligence: should I apply, and why?",
    category: "Backend · AI · Data",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "assets/projects/roleradar.svg",
    summary:
      "Job platform that deduplicates ~35k internship and new-grad listings, attaches an H-1B sponsorship signal from DOL filings, and scores each role against a résumé with cited evidence.",
    problem:
      "Job boards can't tell candidates who actually sponsors, and \"chat with your résumé\" tools invent claims you can't defend in an interview.",
    built: [
      "Ingest pipeline that normalizes and deduplicates ~35k listings into PostgreSQL",
      "Deterministic verdict and match score; the model only writes prose, and any uncited sentence is deleted",
      "Hard-constraint gate (graduation window, sponsorship, work authorization) that can veto a match",
      "Next.js frontend → Spring Boot API → Python decision workers, with pgvector and Redis",
    ],
    metrics: [
      { label: "Listings deduplicated", value: "~35,000" },
      { label: "Automated tests", value: "283" },
      { label: "Services", value: "Next.js · Spring Boot · Python" },
    ],
    metricsNote: "",
    tests: 283,
    stack: ["Python", "FastAPI", "Java", "Spring Boot", "Next.js", "PostgreSQL", "pgvector", "Redis", "Docker", "GitHub Actions", "AWS", "LLM APIs"],
    links: { github: "https://github.com/salman-khan03/JobEngine", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "jarvis",
    name: "Jarvis AI",
    tagline: "A personal AI agent with tool calling, memory, and production-grade tests",
    category: "AI Agent · Python",
    status: "complete",
    featured: true,
    year: "2026",
    thumbnail: "assets/projects/jarvis.svg",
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
    featured: false,
    year: "2026",
    thumbnail: "assets/projects/bayou.svg",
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
    featured: false,
    year: "2026",
    thumbnail: "assets/projects/fifa.svg",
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
    id: "fitforge",
    name: "FitForge AI",
    tagline: "RAG fitness coach grounded in a curated knowledge base",
    category: "AI · RAG",
    status: "in-progress",
    featured: false,
    year: "2026",
    thumbnail: "assets/projects/fitforge.svg",
    summary:
      "AI coaching app that answers training questions with retrieval-augmented generation over a curated fitness knowledge base. Deployment and evaluation metrics in progress.",
    problem: "Generic chatbots give confident, unsourced fitness advice.",
    built: [
      "RAG pipeline with ChromaDB retrieval and a FastAPI backend",
      "Next.js frontend, Supabase auth, Dockerized 47-file monorepo",
      "Evaluation harness for retrieval quality (in progress)",
    ],
    metrics: [],
    metricsNote: "",
    tests: 0,
    stack: ["Python", "FastAPI", "RAG", "ChromaDB", "Next.js", "React", "Supabase", "Docker"],
    links: { github: "https://github.com/salman-khan03/FitForge-AI", demo: "", video: "", caseStudy: "" },
  },
  {
    id: "capstone",
    name: "Agentic GitHub Workflow (Capstone)",
    tagline: "Issue → sandboxed fix → tests → evidence-backed PR, with a human approving the merge",
    category: "AI Agents · DevTools",
    status: "in-progress",
    featured: false,
    year: "2027",
    thumbnail: "assets/projects/capstone.svg",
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
    tagline: "Space-themed portfolio with a grounded AI chatbot and a Job Fit Agent",
    category: "Frontend · AI",
    status: "live",
    featured: false,
    year: "2026",
    thumbnail: "assets/projects/portfolio.svg",
    summary:
      "Zero-dependency static site with an AI chatbot that answers only from this site's data, and an agent that maps a job description to evidence from my projects.",
    problem: "Recruiters spend seconds on a portfolio; the evidence has to come to them.",
    built: [
      "Local retrieval chatbot (BM25) that works on any static host, upgraded to an LLM on Vercel",
      "Job Fit Agent: skill extraction, evidence matching, constraint checks and an outreach draft",
      "Data-validation script and unit tests run in GitHub Actions on every push",
    ],
    metrics: [],
    metricsNote: "",
    tests: 0,
    stack: ["JavaScript", "HTML/CSS", "Serverless", "LLM APIs", "RAG", "GitHub Actions", "Vercel"],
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
    thumbnail: "assets/projects/my-new-project.png",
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
export const SKILLS = [
  {
    group: "Languages",
    items: [
      { name: "Python", projects: ["jarvis", "roleradar", "bayou", "fifa", "fitforge"] },
      { name: "TypeScript", projects: ["devscout", "bayou", "fifa"] },
      { name: "JavaScript", projects: ["portfolio", "devscout"] },
      { name: "Java", projects: ["roleradar"] },
      { name: "SQL", projects: ["devscout", "roleradar", "bayou"] },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "FastAPI", projects: ["roleradar", "bayou", "fifa", "fitforge"] },
      { name: "Node.js", projects: ["devscout"] },
      { name: "Express", projects: ["devscout"] },
      { name: "Spring Boot", projects: ["roleradar"] },
      { name: "REST APIs", projects: ["devscout", "roleradar", "bayou"] },
      { name: "Celery", projects: ["bayou"] },
      { name: "Serverless", projects: ["portfolio", "jarvis"] },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", projects: ["devscout", "fifa", "bayou", "fitforge"] },
      { name: "Next.js", projects: ["roleradar", "fifa", "bayou", "fitforge"] },
      { name: "Tailwind CSS", projects: ["devscout"] },
      { name: "Vite", projects: ["devscout"] },
      { name: "Three.js", projects: ["fifa"] },
      { name: "MapLibre", projects: ["bayou"] },
      { name: "HTML/CSS", projects: ["portfolio"] },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", projects: ["devscout", "roleradar", "bayou"] },
      { name: "pgvector", projects: ["devscout", "roleradar", "bayou"] },
      { name: "PostGIS", projects: ["bayou"] },
      { name: "Redis", projects: ["devscout", "roleradar"] },
      { name: "Supabase", projects: ["bayou", "fifa", "fitforge"] },
      { name: "ChromaDB", projects: ["fitforge", "bayou"] },
    ],
  },
  {
    group: "AI & ML",
    items: [
      { name: "LLM APIs", projects: ["jarvis", "roleradar", "portfolio"] },
      { name: "AI Agents", projects: ["jarvis", "capstone", "portfolio"] },
      { name: "Tool calling", projects: ["jarvis"] },
      { name: "RAG", projects: ["fitforge", "portfolio"] },
      { name: "Vector search", projects: ["devscout", "bayou", "roleradar"] },
      { name: "Search ranking & evaluation", projects: ["devscout"] },
      { name: "Machine Learning", projects: ["fifa"] },
      { name: "XGBoost", projects: ["fifa"] },
      { name: "Monte Carlo simulation", projects: ["fifa"] },
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      { name: "Docker", projects: ["devscout", "roleradar", "fitforge", "jarvis"] },
      { name: "GitHub Actions", projects: ["jarvis", "roleradar", "portfolio"] },
      { name: "CI/CD", projects: ["jarvis", "roleradar", "portfolio"] },
      { name: "AWS", projects: ["roleradar"], note: "Studying for AWS Developer – Associate (DVA-C03)" },
      { name: "Vercel", projects: ["jarvis", "portfolio"] },
      { name: "Render", projects: ["devscout"] },
    ],
  },
  {
    group: "Quality & Security",
    items: [
      { name: "Automated testing", projects: ["jarvis", "roleradar", "devscout", "bayou"] },
      { name: "pytest", projects: ["jarvis", "roleradar"] },
      { name: "Vitest", projects: ["devscout"] },
      { name: "Static typing (mypy strict)", projects: ["jarvis"] },
      { name: "RBAC & row-level security", projects: ["devscout"] },
      { name: "Observability (Prometheus)", projects: ["devscout"] },
      { name: "Payments (Stripe)", projects: ["devscout", "fifa"] },
    ],
  },
];

// Convenience exports
export const SITE = { PROFILE, ABOUT, EXPERIENCE, PROJECTS, SKILLS };

export function projectById(id) {
  return PROJECTS.find((p) => p.id === id);
}

export function allSkills() {
  return SKILLS.flatMap((g) => g.items.map((s) => ({ ...s, group: g.group })));
}
