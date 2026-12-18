import Link from "next/link";

export default function NotFound() {
  return (
    <section className="lost">
      <div className="container">
        <div className="eyebrow" style={{ justifyContent: "center" }}>HTTP 404</div>
        <h1 className="gradient-text">404</h1>
        <p className="lead" style={{ marginInline: "auto" }}>GET request failed: this route doesn&apos;t exist. Let&apos;s get you back home.</p>
        <div className="hero-ctas" style={{ justifyContent: "center" }}>
          <Link className="btn btn-primary" href="/">Return home</Link>
          <Link className="btn" href="/projects">View projects</Link>
        </div>
      </div>
    </section>
  );
}
