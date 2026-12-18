"use client";
import Link from "next/link";
import { useState } from "react";
import { PROFILE, projectById } from "@/lib/data";
import { analyzeJob, SAMPLE_JD, type FitResult } from "@/lib/fit";
import { copyText, reducedMotion } from "@/lib/client";
import { CopyIcon, MailIcon, SparkIcon } from "./Icons";

const STEP_LABELS = ["Parse job description", "Extract requirements", "Match against skill graph", "Gather project evidence", "Check role constraints", "Draft outreach message"];
type StepState = "idle" | "active" | "done";

export default function JobFitAgent() {
  const [jd, setJd] = useState("");
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState<{ state: StepState; detail: string }[]>(STEP_LABELS.map(() => ({ state: "idle", detail: "waiting…" })));
  const [result, setResult] = useState<FitResult | null>(null);
  const [warning, setWarning] = useState("");

  const reset = () => { setSteps(STEP_LABELS.map(() => ({ state: "idle", detail: "waiting…" }))); setResult(null); setWarning(""); };

  async function run() {
    if (jd.trim().split(/\s+/).length < 8) {
      reset();
      setWarning("Paste a fuller job description (or load the sample) so the agent has requirements to read.");
      return;
    }
    reset();
    setRunning(true);
    const r = analyzeJob(jd);
    const delay = reducedMotion() ? 0 : 380;
    for (let i = 0; i < STEP_LABELS.length; i++) {
      setSteps((s) => s.map((x, j) => (j === i ? { state: "active", detail: "running…" } : x)));
      await new Promise((res) => setTimeout(res, delay));
      setSteps((s) => s.map((x, j) => (j === i ? { state: "done", detail: r.steps[i].detail } : x)));
    }
    setResult(r);
    setRunning(false);
  }

  const subject = encodeURIComponent("Opportunity for you — from your portfolio");
  const body = result ? encodeURIComponent(`Hi Salman,\n\nI ran your Job Fit Agent on our role (${result.coverage}% skill coverage). I'd like to talk.\n\n`) : "";

  return (
    <div className="agent-grid">
      <div className="panel panel-pad reveal">
        <label htmlFor="jd" className="eyebrow" style={{ marginBottom: ".6rem" }}>Job description</label>
        <textarea id="jd" className="jd-input" placeholder="Paste the full job description here…" value={jd} onChange={(e) => setJd(e.target.value)} />
        <div className="hero-ctas" style={{ margin: "1rem 0 0" }}>
          <button className="btn btn-primary" type="button" id="run" onClick={run} disabled={running}><SparkIcon /> Run agent</button>
          <button className="btn" type="button" id="sample" onClick={() => setJd(SAMPLE_JD)}>Load a sample JD</button>
          <button className="btn btn-ghost" type="button" onClick={() => { setJd(""); reset(); }}>Clear</button>
        </div>
      </div>

      <div className="panel panel-pad reveal" aria-live="polite">
        <h3>Agent trace</h3>
        <ol className="agent-steps">
          {STEP_LABELS.map((label, i) => (
            <li key={label} className={`agent-step ${steps[i].state === "idle" ? "" : steps[i].state}`}>
              <span className="ico"><span>{i + 1}</span></span>
              <div><b>{label}</b><small>{steps[i].detail}</small></div>
            </li>
          ))}
        </ol>

        {warning && <div className="note warn" style={{ marginTop: "1rem" }}>{warning}</div>}

        {result && (
          <div id="results">
            <div className="result-section">
              <div className="result-head">
                <div className="score-ring" style={{ ["--p" as string]: result.coverage }}><div><b>{result.coverage}%</b><small>coverage</small></div></div>
                <div>
                  <h3 style={{ margin: 0 }}>{result.verdict}</h3>
                  <p className="muted" style={{ margin: ".3rem 0 0" }}>{result.matched.length} of {result.total} requirements are backed by project evidence.</p>
                </div>
              </div>
            </div>

            {result.constraints.length > 0 && (
              <div className="result-section"><h4>Role constraints</h4>
                <div className="match-list">{result.constraints.map((c) => <div key={c.text} className={`note ${c.kind}`}>{c.kind === "warn" ? "⚠" : "✓"} {c.text}</div>)}</div>
              </div>
            )}

            {result.matched.length > 0 && (
              <div className="result-section"><h4>Matched with evidence</h4>
                <div className="match-list">
                  {result.matched.map((m) => (
                    <div className="match-item" key={m.label}>
                      <span>✓ {m.label}</span>
                      <span className="ev">
                        {m.projects.map((id, i) => <span key={id}>{i > 0 && ", "}<Link href={`/projects#${id}`}>{projectById(id)?.name ?? id}</Link></span>)}
                        {m.note && <><br />{m.note}</>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.missing.length > 0 && (
              <div className="result-section"><h4>Not yet shown in a project</h4>
                <div className="match-list">{result.missing.map((m) => <div className="match-item gap" key={m}><span>○ {m}</span><span className="ev">ramp-up area</span></div>)}</div>
              </div>
            )}

            <div className="result-section"><h4>Draft outreach</h4>
              <div className="pitch">{result.pitch}</div>
              <div className="card-actions" style={{ marginTop: ".8rem" }}>
                <button className="btn btn-sm" type="button" onClick={() => copyText(result.pitch, "Outreach draft copied")}><CopyIcon /> Copy</button>
                <a className="btn btn-sm btn-primary" href={`mailto:${PROFILE.email}?subject=${subject}&body=${body}`}><MailIcon /> Email Salman about this role</a>
              </div>
            </div>
            <p className="disclaimer">Coverage is keyword-level matching against a published skill graph, not a hiring prediction. Gaps are listed, not hidden.</p>
          </div>
        )}
      </div>
    </div>
  );
}
