"use client";
// "Ask my AI" chat. On Vercel with LLM_API_KEY set, answers come from /api/chat (an LLM
// grounded in data.ts). Otherwise, including GitHub Pages, answers come from the in-browser
// retrieval engine. Either way the bot only knows what this site says.
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { localAnswer, type Answer } from "@/lib/retrieval";
import { BASE_PATH, IS_STATIC } from "@/lib/paths";
import { BotIcon, SendIcon } from "./Icons";

const SUGGESTIONS = ["What has he built?", "Does he know Python?", "Tell me about Jarvis AI", "Why should we hire him?", "When does he graduate?"];

type Msg = { role: "user" | "bot"; text: string; sources?: Answer["sources"]; mode?: string; pending?: boolean };
type Turn = { role: "user" | "assistant"; content: string };

let apiState: "unknown" | "on" | "off" = IS_STATIC ? "off" : "unknown";

async function askApi(question: string, history: Turn[]): Promise<Answer | null> {
  if (apiState === "off") return null;
  try {
    const res = await fetch(`${BASE_PATH}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [...history.slice(-6), { role: "user", content: question }] }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      if ([404, 405, 503].includes(res.status)) apiState = "off";
      return null;
    }
    const data = await res.json();
    if (!data.reply) return null;
    apiState = "on";
    return { text: data.reply, sources: [], mode: `llm:${data.model ?? "model"}` };
  } catch {
    return null;
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: `Hi! I'm ${PROFILE.shortName}'s portfolio assistant. Ask me about his projects, skills, or experience. I only answer from what's on this site, and I'll tell you when I don't know.` },
  ]);
  const history = useRef<Turn[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ask = useCallback(async (q: string) => {
    const question = q.trim();
    if (!question) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: question }, { role: "bot", text: "", pending: true }]);
    const started = performance.now();
    const ans = (await askApi(question, history.current)) ?? localAnswer(question);
    await new Promise((r) => setTimeout(r, Math.max(0, 450 - (performance.now() - started))));
    history.current.push({ role: "user", content: question }, { role: "assistant", content: ans.text });
    setMsgs((m) => [...m.slice(0, -1), { role: "bot", text: ans.text, sources: ans.sources, mode: ans.mode }]);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) ask(q);
    };
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, [ask]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 50); }, [open]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [msgs]);

  return (
    <>
      <button className="chat-fab" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dot" /><BotIcon /><span className="label">Ask my AI</span>
      </button>
      <section className={`chat-panel${open ? " open" : ""}`} role="dialog" aria-label="Chat with Salman's AI assistant" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <div className="chat-head">
          <span className="brand-mark">AI</span>
          <div><b>Ask about {PROFILE.shortName}</b><small>Answers only from this site · cites sources</small></div>
          <button className="close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="chat-log" aria-live="polite" ref={logRef}>
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.pending ? (
                <span className="typing"><span /><span /><span /></span>
              ) : (
                <>
                  {m.text}
                  {!!m.sources?.length && (
                    <div className="sources">
                      {m.sources.map((s) => (
                        <Link key={s.url + s.title} href={s.url} onClick={() => setOpen(false)}>{s.title}</Link>
                      ))}
                    </div>
                  )}
                  {m.mode && <span className="meta">{m.mode.startsWith("llm") ? "AI model · grounded in site data" : "Site search · runs in your browser"}</span>}
                </>
              )}
            </div>
          ))}
        </div>
        <div className="chat-suggest">
          {SUGGESTIONS.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <input ref={inputRef} id="chat-input" aria-label="Your question" autoComplete="off" maxLength={500}
            placeholder="Ask about projects, skills, experience…" value={input} onChange={(e) => setInput(e.target.value)} />
          <button type="submit" aria-label="Send"><SendIcon size={16} /></button>
        </form>
      </section>
    </>
  );
}
