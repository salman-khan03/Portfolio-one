import Link from "next/link";
import { PROFILE } from "@/lib/data";
import { asset } from "@/lib/paths";
import { ArrowIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Socials() {
  return (
    <div className="hero-socials">
      <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
      <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
      <a className="icon-btn" href={`mailto:${PROFILE.email}`} aria-label="Email"><MailIcon /></a>
    </div>
  );
}

export function CtaButtons() {
  return (
    <>
      <Link className="btn btn-primary" href="/projects">View projects <ArrowIcon /></Link>
      <a className="btn" href={asset(PROFILE.resume)} target="_blank" rel="noopener"><FileIcon /> Download résumé</a>
      <Link className="btn" href="/contact"><MailIcon /> Contact me</Link>
    </>
  );
}
