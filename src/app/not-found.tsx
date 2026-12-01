import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="shell not-found">
      <p className="not-found-label">404</p>
      <h1>This page isn’t here.</h1>
      <p>
        The link might be outdated, or the page may have moved. You can return home or browse the
        three project write-ups.
      </p>
      <div className="not-found-actions">
        <Link className="text-link text-link-primary" href="/">
          Return home
        </Link>
        <Link className="text-link" href="/projects">
          Browse projects
        </Link>
      </div>
    </main>
  );
}
