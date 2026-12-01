import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="shell not-found">
      <p className="not-found-label">404 · Page not found</p>
      <h1>That page isn’t here.</h1>
      <p>The portfolio has two pages. Head back to the profile or browse the project write-ups.</p>
      <nav className="not-found-actions" aria-label="Suggested pages">
        <Link className="text-link text-link-primary" href="/">Home</Link>
        <Link className="text-link" href="/projects">Projects</Link>
      </nav>
    </main>
  );
}
