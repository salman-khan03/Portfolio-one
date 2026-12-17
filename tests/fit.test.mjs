import test from "node:test";
import assert from "node:assert/strict";
import { extractSkills } from "../js/lib/taxonomy.js";
import { analyzeJob, SAMPLE_JD } from "../js/lib/fit.js";

test("extracts tricky skill names without false positives", () => {
  const s = extractSkills("We use C++, C#, Node.js, CI/CD and JavaScript (not Java).");
  assert.ok(s.includes("C++"));
  assert.ok(s.includes("C#"));
  assert.ok(s.includes("Node.js"));
  assert.ok(s.includes("CI/CD"));
  assert.ok(s.includes("JavaScript"));
});

test("does not read 'Java' inside 'JavaScript'", () => {
  assert.ok(!extractSkills("Strong JavaScript skills").includes("Java"));
});

test("'Go' counts only as a language in a list, not as an English verb", () => {
  assert.ok(!extractSkills("You will go to market with the team.").includes("Go"));
  assert.ok(extractSkills("Languages: Python, Go, Rust").includes("Go"));
});

test("sample JD gives a matched, evidence-backed report", () => {
  const r = analyzeJob(SAMPLE_JD);
  assert.ok(r.total >= 8, `found ${r.total}`);
  assert.ok(r.matched.find((m) => m.label === "Python"));
  assert.ok(r.missing.includes("Kubernetes"), "Kubernetes must be reported as a gap");
  assert.ok(r.coverage > 50 && r.coverage < 100);
  assert.equal(r.steps.length, 6);
  assert.match(r.pitch, /Salman Aziz Khan/);
});

test("senior role with many years is flagged honestly", () => {
  const r = analyzeJob("Senior Software Engineer. 7+ years of experience with Python and AWS.");
  assert.ok(r.constraints.some((c) => c.kind === "warn" && /7\+ years/.test(c.text)));
  assert.ok(r.constraints.some((c) => /senior/i.test(c.text)));
});

test("empty input does not invent a score", () => {
  const r = analyzeJob("");
  assert.equal(r.coverage, 0);
  assert.equal(r.verdict, "Not enough detail");
});
