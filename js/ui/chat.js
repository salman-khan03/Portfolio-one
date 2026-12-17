// "Ask Salman's AI" chat widget.
// 1) On Vercel with an API key set, answers come from an LLM grounded in data.js (api/chat.js).
// 2) Everywhere else (GitHub Pages, local), answers come from the in-browser retrieval engine.
// Either way the bot only knows what this site says.

import { localAnswer } from "../lib/retrieval.js";
import { PROFILE } from "../data.js";
import { $, esc, ICONS } from "./util.js";

const SUGGESTIONS = [
  "What has he built?",
  "Does he know AWS?",
  "Tell me about Jarvis AI",
  "Why should we hire him?",
  "When does he graduate?",
];

let apiState = location.hostname.endsWith("github.io") || location.protocol === "file:" ? "off" : "unknown";
const history = [];

async function askApi(question) {
  if (apiState === "off") return null;
  try {
    const res = await fetch("api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [...history.slice(-6), { role: "user", content: question }] }),
      signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
    });
    if (!res.ok) {
      if (res.status === 404 || res.status === 405 || res.status === 503) apiState = "off";
      return null;
    }
    const data = await res.json();
    if (!data.reply) return null;
    apiState = "on";
    return { text: data.reply, sources: [], mode: `llm:${data.model || "model"}` };
  } catch {
    return null;
  }
}

export function mountChat() {
  const fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.setAttribute("aria-haspopup", "dialog");
  fab.innerHTML = `<span class="dot"></span>${ICONS.bot.replace("<svg", '<svg width="18" height="18"')}<span class="label">Ask my AI</span>`;

  const panel = document.createElement("section");
  panel.className = "chat-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Chat with Salman's AI assistant");
  panel.innerHTML = `
    <div class="chat-head">
      <span class="brand-mark">AI</span>
      <div><b>Ask about ${esc(PROFILE.shortName)}</b><small>Answers only from this site · cites sources</small></div>
      <button class="close" type="button" aria-label="Close chat">✕</button>
    </div>
    <div class="chat-log" aria-live="polite"></div>
    <div class="chat-suggest">${SUGGESTIONS.map((s) => `<button type="button">${esc(s)}</button>`).join("")}</div>
    <form class="chat-form">
      <label class="sr-only" for="chat-input" style="position:absolute;left:-9999px">Your question</label>
      <input id="chat-input" autocomplete="off" maxlength="500" placeholder="Ask about projects, skills, experience…" />
      <button type="submit" aria-label="Send">${ICONS.send.replace("<svg", '<svg width="16" height="16"')}</button>
    </form>`;
  document.body.append(fab, panel);

  const log = $(".chat-log", panel);
  const input = $("#chat-input", panel);

  function add(role, html) {
    const el = document.createElement("div");
    el.className = `msg ${role}`;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  add(
    "bot",
    `Hi! I'm ${esc(PROFILE.shortName)}'s portfolio assistant. Ask me about his projects, skills, or experience. I only answer from what's on this site, and I'll tell you when I don't know.`
  );

  async function ask(q) {
    const question = q.trim();
    if (!question) return;
    add("user", esc(question));
    input.value = "";
    const typing = add("bot", `<span class="typing"><span></span><span></span><span></span></span>`);
    const started = performance.now();
    let ans = await askApi(question);
    if (!ans) ans = localAnswer(question);
    const wait = Math.max(0, 450 - (performance.now() - started));
    await new Promise((r) => setTimeout(r, wait));
    const src = ans.sources?.length
      ? `<div class="sources">${ans.sources.map((s) => `<a href="${esc(s.url)}">${esc(s.title)}</a>`).join("")}</div>`
      : "";
    const mode = ans.mode.startsWith("llm") ? "AI model · grounded in site data" : "Site search · runs in your browser";
    typing.innerHTML = `${esc(ans.text)}${src}<span class="meta">${mode}</span>`;
    history.push({ role: "user", content: question }, { role: "assistant", content: ans.text });
    log.scrollTop = log.scrollHeight;
  }

  const open = (state) => {
    panel.classList.toggle("open", state);
    fab.setAttribute("aria-expanded", String(state));
    if (state) setTimeout(() => input.focus(), 50);
  };
  fab.addEventListener("click", () => open(!panel.classList.contains("open")));
  $(".close", panel).addEventListener("click", () => open(false));
  panel.addEventListener("keydown", (e) => e.key === "Escape" && open(false));
  $(".chat-form", panel).addEventListener("submit", (e) => {
    e.preventDefault();
    ask(input.value);
  });
  $(".chat-suggest", panel).addEventListener("click", (e) => {
    if (e.target.matches("button")) ask(e.target.textContent);
  });

  // Let other components open the chat with a question.
  window.addEventListener("open-chat", (e) => {
    open(true);
    if (e.detail) ask(e.detail);
  });
}
