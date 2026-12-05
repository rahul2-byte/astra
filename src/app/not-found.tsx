import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <p className="kicker">404 | Page not found</p>
      <h1 className="cs-title">This page isn’t here.</h1>
      <p className="lede">That link may be old. Return home or browse the projects.</p>
      <div className="cs-actions">
        <Link className="pill pill-green" href="/">Return home</Link>
        <Link className="pill pill-dark" href="/projects">Browse projects</Link>
      </div>
    </main>
  );
}
