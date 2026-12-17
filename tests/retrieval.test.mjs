import test from "node:test";
import assert from "node:assert/strict";
import { localAnswer, knowledgeText } from "../js/lib/retrieval.js";

test("answers a project question from site data", () => {
  const a = localAnswer("Tell me about DevScout");
  assert.match(a.text, /DevScout/);
  assert.ok(a.sources.length > 0);
});

test("skill questions cite evidence, and unknown skills are admitted", () => {
  assert.match(localAnswer("Does he know PostgreSQL?").text, /Yes, PostgreSQL/);
  assert.match(localAnswer("Does he know Kubernetes?").text, /isn't shown/);
});

test("contact and availability intents", () => {
  assert.match(localAnswer("How can I contact him?").text, /salmanazizkhan02@gmail.com/);
  assert.match(localAnswer("When does he graduate?").text, /May 2027/);
});

test("off-topic questions fall back instead of inventing", () => {
  const a = localAnswer("What is his favourite pizza topping?");
  assert.equal(a.mode, "fallback");
});

test("knowledge text covers every project", () => {
  const k = knowledgeText();
  for (const name of ["DevScout", "RoleRadar", "Jarvis", "Bayou", "FitForge"]) assert.match(k, new RegExp(name));
});
