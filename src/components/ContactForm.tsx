"use client";
import { useState } from "react";
import { PROFILE } from "@/lib/data";
import { copyText } from "@/lib/client";
import { MailIcon, SendIcon } from "./Icons";

export function CopyEmailCard() {
  return (
    <button className="panel contact-card reveal" type="button" style={{ textAlign: "left", cursor: "pointer" }} onClick={() => copyText(PROFILE.email, "Email address copied")}>
      <span className="icon-btn"><MailIcon /></span>
      <span><b>{PROFILE.email}</b><small>Click to copy</small></span>
    </button>
  );
}

export default function ContactForm() {
  const year = PROFILE.graduation.split(" ").pop();
  const [f, setF] = useState({ name: "", email: "", reason: `Full-time role (New Grad ${year})`, msg: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form className="panel panel-pad form reveal" onSubmit={(e) => {
      e.preventDefault();
      const subject = encodeURIComponent(`${f.reason} — from ${f.name}`);
      const body = encodeURIComponent(`${f.msg}\n\n— ${f.name} (${f.email})`);
      location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    }}>
      <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" required autoComplete="name" value={f.name} onChange={set("name")} /></div>
      <div className="field"><label htmlFor="c-email">Your email</label><input id="c-email" type="email" required autoComplete="email" value={f.email} onChange={set("email")} /></div>
      <div className="field"><label htmlFor="c-reason">Reason</label>
        <select id="c-reason" value={f.reason} onChange={set("reason")}>
          {[`Full-time role (New Grad ${year})`, "Interview request", "Referral", "Project collaboration", "Just saying hi"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" required value={f.msg} onChange={set("msg")} /></div>
      <button className="btn btn-primary" type="submit"><SendIcon /> Send message</button>
      <p className="disclaimer" style={{ margin: 0 }}>Opens your email app with the message filled in. No data is stored on this site.</p>
    </form>
  );
}
