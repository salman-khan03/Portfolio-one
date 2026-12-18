import type { Metadata } from "next";
import { PROFILE } from "@/lib/data";
import { asset } from "@/lib/paths";
import ContactForm, { CopyEmailCard } from "@/components/ContactForm";
import { FileIcon, GitHubIcon, LinkedInIcon, MapIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Salman Aziz Khan about new-grad 2027 software engineering roles: email, LinkedIn, GitHub and résumé.",
};

export default function Contact() {
  return (
    <section>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Contact</div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)" }}>Let&apos;s <span className="gradient-text">talk.</span></h1>
          <p className="lead">Hiring for a {PROFILE.graduation} new-grad role, want to talk through a project, or have a referral in mind? I&apos;d love to hear from you.</p>
        </div>
        <div className="contact-grid">
          <div style={{ display: "grid", gap: ".8rem", alignContent: "start" }}>
            <CopyEmailCard />
            <a className="panel contact-card reveal" href={PROFILE.linkedin} target="_blank" rel="noopener"><span className="icon-btn"><LinkedInIcon /></span><span><b>LinkedIn</b><small>linkedin.com/in/{PROFILE.linkedin.split("/in/")[1]}</small></span></a>
            <a className="panel contact-card reveal" href={PROFILE.github} target="_blank" rel="noopener"><span className="icon-btn"><GitHubIcon /></span><span><b>GitHub</b><small>github.com/{PROFILE.githubUser}</small></span></a>
            <a className="panel contact-card reveal" href={asset(PROFILE.resume)} target="_blank" rel="noopener"><span className="icon-btn"><FileIcon /></span><span><b>Résumé (PDF)</b><small>Download</small></span></a>
            <div className="panel contact-card reveal"><span className="icon-btn"><MapIcon /></span><span><b>{PROFILE.location}</b><small>{PROFILE.relocation}</small></span></div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
