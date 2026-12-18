// Grounded chatbot engine. Works fully in the browser (no API key, no cost):
// BM25 retrieval over chunks built from data.ts, plus a few intent rules.
// On Vercel, api/chat.js can upgrade answers with an LLM using the same data.

import { PROFILE, ABOUT, EXPERIENCE, PROJECTS, SKILLS } from "./data";
import { extractSkills } from "./taxonomy";
import { evidenceFor } from "./fit";

const STOP = new Set(
  "a an the and or of to in on for with is are was were be been by at as it its this that what which who whom how does do did has have had can could would should will i you he she they we his her their me my your about tell from any some much many more most there here into than then also just so very".split(" ")
);

export interface Source { title: string; url: string }
export interface Answer { text: string; sources: Source[]; mode: string }
export interface Chunk { id: string; title: string; url: string; text: string; answer: string }
interface Doc extends Chunk { tokens: string[] }
export interface Index { docs: Doc[]; df: Map<string, number>; avgLen: number; N: number }

const SYNONYMS: Record<string, string[]> = {
  ml: ["machine", "learning", "xgboost"],
  ai: ["llm", "agent", "rag"],
  llm: ["ai", "llm", "agent"],
  db: ["database", "postgresql"],
  database: ["postgresql", "sql", "redis"],
  cloud: ["aws", "vercel", "docker"],
  frontend: ["react", "next", "tailwind"],
  backend: ["fastapi", "node", "spring", "api"],
  test: ["tests", "testing", "coverage"],
  experience: ["tutor", "extern", "program"],
  work: ["tutor", "extern", "experience"],
  school: ["university", "computer", "science"],
  education: ["university", "degree", "computer", "science"],
  degree: ["university", "computer", "science"],
};

export function tokenize(text: string): string[] {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/[\s\-.]+/)
    .filter((t) => t && !STOP.has(t))
    .map((t) => (t.length > 4 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t));
}

/** Build retrieval chunks from site data. Each chunk carries a ready answer. */
export function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];
  chunks.push({
    id: "profile",
    title: "About Salman",
    url: "/about",
    text: `${PROFILE.name} ${PROFILE.title} ${PROFILE.tagline} ${ABOUT.intro.join(" ")} ${PROFILE.lookingFor}`,
    answer: `${PROFILE.name} is a Computer Science senior at North American University (graduating ${PROFILE.graduation}) focused on backend, full-stack and AI engineering. He measures what he builds: Jarvis runs 100 tests at 98% branch coverage and Bayou ships with a 48-test suite.`,
  });
  chunks.push({
    id: "currently",
    title: "What he's working on now",
    url: "/about",
    text: `currently now working learning ${ABOUT.currently.join(" ")}`,
    answer: `Right now Salman is: ${ABOUT.currently.map((c) => c.charAt(0).toLowerCase() + c.slice(1)).join("; ")}.`,
  });
  for (const p of PROJECTS) {
    const metrics = p.metrics.map((m) => `${m.label}: ${m.value}`).join("; ");
    chunks.push({
      id: `project:${p.id}`,
      title: p.name,
      url: `/projects#${p.id}`,
      text: `${p.name} ${p.name} project ${p.tagline} ${p.category} ${p.summary} ${p.problem} ${p.built.join(" ")} ${p.stack.join(" ")} ${metrics}`,
      answer:
        `${p.name}: ${p.summary}` +
        (metrics ? ` Key results: ${metrics}.` : "") +
        ` Stack: ${p.stack.slice(0, 8).join(", ")}.` +
        (p.status === "in-progress" ? " (In progress.)" : ""),
    });
  }
  for (const e of EXPERIENCE) {
    chunks.push({
      id: `exp:${e.org}:${e.role}`,
      title: `${e.role} · ${e.org}`,
      url: "/experience",
      text: `${e.role} ${e.org} ${e.period} ${e.type} experience ${e.points.join(" ")} ${e.tags.join(" ")}`,
      answer: `${e.role} at ${e.org} (${e.period}): ${e.points.join(" ")}`,
    });
  }
  for (const g of SKILLS) {
    chunks.push({
      id: `skills:${g.group}`,
      title: `${g.group} skills`,
      url: "/about#skills",
      text: `skills stack technologies ${g.group} ${g.items.map((s) => s.name).join(" ")}`,
      answer: `${g.group}: ${g.items.map((s) => s.name).join(", ")}. Each one is backed by a project on the Projects page.`,
    });
  }
  return chunks;
}

export function buildIndex(chunks: Chunk[] = buildChunks()): Index {
  const docs = chunks.map((c) => ({ ...c, tokens: tokenize(`${c.title} ${c.text}`) }));
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d.tokens)) df.set(t, (df.get(t) || 0) + 1);
  const avgLen = docs.reduce((s, d) => s + d.tokens.length, 0) / Math.max(docs.length, 1);
  return { docs, df, avgLen, N: docs.length };
}

export function search(index: Index, query: string, k = 3): { doc: Doc; score: number }[] {
  const base = tokenize(query);
  const q = [...base];
  for (const t of base) if (SYNONYMS[t]) q.push(...SYNONYMS[t]);
  const k1 = 1.4;
  const b = 0.75;
  const scored = index.docs.map((d) => {
    let score = 0;
    for (const t of q) {
      const n = index.df.get(t);
      if (!n) continue;
      const tf = d.tokens.filter((x) => x === t).length;
      if (!tf) continue;
      const idf = Math.log(1 + (index.N - n + 0.5) / (n + 0.5));
      score += (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * d.tokens.length) / index.avgLen));
    }
    return { doc: d, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
}

const INTENTS: { id: string; re: RegExp; answer: () => string; sources?: Source[] }[] = [
  {
    id: "greeting",
    re: /^\s*(hi|hello|hey|yo|hiya|good (morning|afternoon|evening))\b[\s!.?]*$/i,
    answer: () => `Hi! I'm Salman's portfolio assistant. Ask me about his projects, skills, experience, or how to reach him.`,
  },
  {
    id: "projects",
    re: /\b(what (has|did) he (built|build|made|make|ship)|(his|the) projects|show me (his )?(work|projects)|portfolio projects)\b/i,
    answer: () =>
      `Salman's projects: ${PROJECTS.map((p) => `${p.name} (${p.tagline})`).join("; ")}. The Projects page has code links and case studies.`,
    sources: [{ title: "Projects", url: "/projects" }],
  },
  {
    id: "contact",
    re: /\b(contact|reach|email|e-mail|get in touch|message him|talk to him|linkedin|phone)\b/i,
    answer: () => `Email Salman at ${PROFILE.email}, or connect on LinkedIn (${PROFILE.linkedin}). The Contact page has a quick form too.`,
    sources: [{ title: "Contact", url: "/contact" }],
  },
  {
    id: "resume",
    re: /\b(resume|résumé|cv)\b/i,
    answer: () => `You can download Salman's résumé from the "Résumé" button in the top bar, or from the Contact page.`,
    sources: [{ title: "Résumé", url: PROFILE.resume }],
  },
  {
    id: "availability",
    re: /\b(graduat|available|availability|start date|when can|open to work|looking for|new grad|full[- ]time|intern)/i,
    answer: () => `Salman graduates in ${PROFILE.graduation} and is looking for: ${PROFILE.lookingFor}. He's based in ${PROFILE.location} and ${PROFILE.relocation.toLowerCase()}.`,
    sources: [{ title: "About", url: "/about" }],
  },
  {
    id: "location",
    re: /\b(where (is he|does he live|based)|location|relocat|based in|remote)\b/i,
    answer: () => `Salman is based in ${PROFILE.location} and is ${PROFILE.relocation.toLowerCase()}.`,
  },
  {
    id: "why",
    re: /\b(why (should|would) (we|i) hire|why hire|what makes him|stand out|strength)/i,
    answer: () =>
      `He ships measured, tested work: Jarvis AI has 100 tests at 98% branch coverage, Bayou joins FEMA flood data with listings behind a 48-test suite, and his World Cup predictor improved after he found and fixed a bug that inflated scoring rates 4–5×. Try the Job Fit Agent with your job description to see the evidence for your role.`,
    sources: [{ title: "Job Fit Agent", url: "/agent" }, { title: "Projects", url: "/projects" }],
  },
];

/** Answer a question about skills directly from the evidence graph. */
function skillAnswer(question: string): Answer | null {
  const labels = extractSkills(question);
  if (!labels.length || labels.length > 4) return null;
  const parts: string[] = [];
  const sources: Source[] = [];
  for (const label of labels) {
    const ev = evidenceFor(label);
    if (ev) {
      const names = ev.projects.map((id) => PROJECTS.find((p) => p.id === id)?.name || id);
      parts.push(`Yes, ${label}: used in ${names.join(", ")}.${ev.note ? ` ${ev.note}.` : ""}`);
      for (const id of ev.projects.slice(0, 2)) sources.push({ title: PROJECTS.find((p) => p.id === id)?.name || id, url: `/projects#${id}` });
    } else {
      parts.push(`${label} isn't shown in Salman's projects yet.`);
    }
  }
  return { text: parts.join(" "), sources, mode: "skills" };
}

let INDEX: Index | null = null;

/** Main entry: returns { text, sources, mode }. */
export function localAnswer(question: string): Answer {
  const q = String(question || "").trim();
  if (!q) return { text: "Ask me anything about Salman's work.", sources: [], mode: "empty" };

  for (const intent of INTENTS) {
    if (intent.re.test(q)) return { text: intent.answer(), sources: intent.sources || [], mode: `intent:${intent.id}` };
  }

  const isSkillQ = /\b(know|use|used|experience with|familiar|work(ed)? with|skill|proficien|does he|can he|has he|good at|strong in|any experience)\b/i.test(q);
  if (isSkillQ) {
    const s = skillAnswer(q);
    if (s) return s;
  }

  INDEX = INDEX || buildIndex();
  const hits = search(INDEX, q, 3);
  if (!hits.length || hits[0].score < 1.2) {
    const s = skillAnswer(q);
    if (s) return s;
    return {
      text: `I only know what's on this site, and I couldn't find that here. You can ask Salman directly at ${PROFILE.email}.`,
      sources: [{ title: "Contact", url: "/contact" }],
      mode: "fallback",
    };
  }
  const [top, ...rest] = hits;
  let text = top.doc.answer;
  const related = rest.filter((h) => h.score > top.score * 0.6).map((h) => h.doc.title);
  if (related.length) text += ` Related: ${related.join(", ")}.`;
  return {
    text,
    sources: hits.slice(0, 2).map((h) => ({ title: h.doc.title, url: h.doc.url })),
    mode: "retrieval",
  };
}

/** Compact plain-text knowledge base for the LLM system prompt (used by api/chat.js). */
export function knowledgeText(): string {
  return buildChunks()
    .map((c) => `## ${c.title}\n${c.answer}`)
    .join("\n\n");
}
