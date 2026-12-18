import { PROFILE } from "@/lib/data";
import { asset } from "@/lib/paths";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js, React & TypeScript ·{" "}
          <a href="https://github.com/salman-khan03/Portfolio-one" target="_blank" rel="noopener">View source</a>
        </div>
        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href={asset(PROFILE.resume)} target="_blank" rel="noopener">Résumé</a>
          <span className="faint">Press <kbd>/</kbd> for the terminal</span>
        </div>
      </div>
    </footer>
  );
}
