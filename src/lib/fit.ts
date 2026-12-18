// Job Fit Agent — a deterministic agent that reads a job description and
// maps each requirement to evidence in this portfolio. No model decides the
// score: every number here comes from published code you can read.

import { PROFILE, PROJECTS, allSkills } from "./data";
import { extractSkills, FUNDAMENTAL_EVIDENCE, isFundamental } from "./taxonomy";

export interface Evidence { label: string; projects: string[]; note: string }
export interface MatchedSkill extends Evidence { projectNames: string[]; fundamental: boolean }
export interface Constraint { kind: "ok" | "warn"; text: string }
export interface AgentStep { id: string; label: string; detail: string }
export interface TopProject { id: string; name: string; hits: number; github: string }
export interface FitResult {
  skills: string[]; matched: MatchedSkill[]; missing: string[]; coverage: number; verdict: string;
  constraints: Constraint[]; topProjects: TopProject[]; pitch: string; steps: AgentStep[]; total: number;
}

const projectName = (id: string): string => PROJECTS.find((p) => p.id === id)?.name || id;

/** Look up portfolio evidence for a taxonomy label. Returns null if not proven. */
export function evidenceFor(label: string): Evidence | null {
  const skill = allSkills().find((s) => s.name.toLowerCase() === label.toLowerCase());
  if (skill && skill.projects.length) {
    return { label, projects: skill.projects, note: skill.note || "" };
  }
  if (FUNDAMENTAL_EVIDENCE[label]) return { label, ...FUNDAMENTAL_EVIDENCE[label] };
  return null;
}

/** Signals beyond skills: seniority, years, degree, location, grad window. */
export function readConstraints(jd: string): Constraint[] {
  const text = String(jd || "");
  const lower = text.toLowerCase();
  const notes: Constraint[] = [];

  const years = [...lower.matchAll(/(\d{1,2})\s*\+?\s*(?:-|to|–)?\s*\d{0,2}\s*\+?\s*years?/g)]
    .map((m) => Number(m[1]))
    .filter((n) => n > 0 && n < 30);
  const maxYears = years.length ? Math.max(...years) : 0;
  if (maxYears >= 3) {
    notes.push({ kind: "warn", text: `Asks for ${maxYears}+ years of experience. Salman is a ${PROFILE.graduation} new grad; his evidence is project and externship work.` });
  } else if (maxYears > 0) {
    notes.push({ kind: "ok", text: `Asks for ${maxYears} year(s) of experience. Comparable project depth is shown below.` });
  }

  if (/\b(senior|staff|principal|lead engineer|tech lead)\b/.test(lower)) {
    notes.push({ kind: "warn", text: "Role title reads senior-level. Salman is targeting new-grad and entry-level roles." });
  }
  if (/\b(new grad|new graduate|entry[- ]level|early career|university grad|graduate 2027|class of 2027|2027)\b/.test(lower)) {
    notes.push({ kind: "ok", text: `Early-career role. Salman graduates in ${PROFILE.graduation}.` });
  }
  if (/\b(bachelor'?s?|b\.?s\.?|degree)\b/.test(lower) && /computer science|cs\b|engineering|related field/.test(lower)) {
    notes.push({ kind: "ok", text: `Degree requirement: B.S. Computer Science, expected ${PROFILE.graduation}.` });
  }
  if (/security clearance|ts\/sci|secret clearance/.test(lower)) {
    notes.push({ kind: "warn", text: "Mentions a security clearance. Confirm eligibility with Salman directly." });
  }
  if (/\bremote\b/.test(lower)) notes.push({ kind: "ok", text: "Remote-friendly role." });
  if (/\b(on[- ]?site|in[- ]office|hybrid|relocat)/.test(lower)) {
    notes.push({ kind: "ok", text: `Location: based in ${PROFILE.location} and ${PROFILE.relocation.toLowerCase()}.` });
  }
  return notes;
}

/**
 * Analyze a job description.
 * Returns { skills, matched, missing, coverage, verdict, constraints, steps, pitch }.
 */
export function analyzeJob(jd: string): FitResult {
  const skills = extractSkills(jd);
  const matched: MatchedSkill[] = [];
  const missing: string[] = [];
  for (const label of skills) {
    const ev = evidenceFor(label);
    if (ev) matched.push({ ...ev, projectNames: ev.projects.map(projectName), fundamental: isFundamental(label) });
    else missing.push(label);
  }

  const total = matched.length + missing.length;
  const coverage = total ? Math.round((matched.length / total) * 100) : 0;
  let verdict = "Not enough detail";
  if (total >= 3) {
    if (coverage >= 75) verdict = "Strong match";
    else if (coverage >= 50) verdict = "Good match, with ramp-up areas";
    else verdict = "Partial match";
  }

  // Projects ranked by how many requested skills each one proves.
  const projectHits = new Map<string, number>();
  for (const m of matched) for (const id of m.projects) projectHits.set(id, (projectHits.get(id) || 0) + 1);
  const topProjects = [...projectHits.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, hits]) => ({ id, name: projectName(id), hits, github: PROJECTS.find((p) => p.id === id)?.links.github || "" }));

  const constraints = readConstraints(jd);
  const pitch = draftPitch({ matched, missing, topProjects });

  const steps: AgentStep[] = [
    { id: "parse", label: "Parse job description", detail: `${String(jd || "").trim().split(/\s+/).filter(Boolean).length} words read` },
    { id: "extract", label: "Extract requirements", detail: `${total} skills and concepts found` },
    { id: "match", label: "Match against skill graph", detail: `${matched.length} proven · ${missing.length} not yet shown` },
    { id: "evidence", label: "Gather project evidence", detail: topProjects.length ? `Top evidence: ${topProjects.map((p) => p.name).join(", ")}` : "No overlapping projects" },
    { id: "constraints", label: "Check role constraints", detail: `${constraints.length} signal(s) checked` },
    { id: "draft", label: "Draft outreach message", detail: "Grounded in the evidence above" },
  ];

  return { skills, matched, missing, coverage, verdict, constraints, topProjects, pitch, steps, total };
}

function listJoin(arr: string[]): string {
  if (arr.length <= 1) return arr.join("");
  return `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
}

export function draftPitch({ matched, missing, topProjects }: { matched: MatchedSkill[]; missing: string[]; topProjects: TopProject[] }): string {
  const strengths = matched.filter((m) => !m.fundamental).slice(0, 5).map((m) => m.label);
  const lines: string[] = [];
  lines.push("Hi,");
  lines.push("");
  lines.push(
    `I'm ${PROFILE.name}, a Computer Science senior graduating in ${PROFILE.graduation}, and I'm interested in this role.` +
      (strengths.length ? ` It lines up with work I've shipped in ${listJoin(strengths)}.` : "")
  );
  if (topProjects.length) {
    lines.push("");
    lines.push("Relevant work:");
    for (const p of topProjects) {
      const proj = PROJECTS.find((x) => x.id === p.id);
      lines.push(`• ${p.name} — ${proj?.tagline || ""}${p.github ? ` (${p.github})` : ""}`);
    }
  }
  if (missing.length) {
    lines.push("");
    lines.push(`I haven't used ${listJoin(missing.slice(0, 3))} in a project yet, and I'd ramp up on it quickly.`);
  }
  lines.push("");
  lines.push(`Portfolio: ${PROFILE.siteUrl || PROFILE.github}`);
  lines.push(`Email: ${PROFILE.email}`);
  lines.push("");
  lines.push("Thanks,");
  lines.push(PROFILE.name);
  return lines.join("\n");
}

export const SAMPLE_JD = `Software Engineer, New Grad (2027)

We're looking for a new graduate software engineer to join our platform team. You'll build backend services and AI-powered features used by thousands of customers.

Requirements
- Bachelor's degree in Computer Science or a related field (graduating 2027)
- Strong programming skills in Python, Java, or TypeScript
- Experience building REST APIs and working with relational databases such as PostgreSQL
- Familiarity with React or Next.js
- Understanding of data structures, algorithms and system design fundamentals

Nice to have
- Experience with LLMs, RAG, or AI agents
- Docker, Kubernetes and CI/CD
- Cloud experience (AWS or GCP)
- Redis or Kafka`;
