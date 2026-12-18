import type { Metadata } from "next";
import JobFitAgent from "@/components/JobFitAgent";

export const metadata: Metadata = {
  title: "Job Fit Agent",
  description: "Paste a job description and Salman's Job Fit Agent maps each requirement to evidence in his projects, flags gaps and drafts an outreach message.",
};

export default function Agent() {
  return (
    <section>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Job Fit Agent</div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)" }}>Is Salman a fit for <span className="gradient-text">your role?</span></h1>
          <p className="lead">Paste a job description. The agent extracts each requirement, matches it to evidence in my projects, flags gaps honestly, checks seniority and degree constraints, and drafts an outreach message. Everything runs in your browser, and the job description never leaves this page.</p>
        </div>
        <JobFitAgent />
      </div>
    </section>
  );
}
