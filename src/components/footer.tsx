import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <nav aria-label="Sections">
          <h2>Sections</h2>
          <ul>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/#experience">Work</Link></li>
            <li><Link href="/#projects">Projects</Link></li>
            <li><Link href="/projects">Case studies</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          <ul>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={`mailto:${site.email}`}>Email</a></li>
          </ul>
        </nav>
        <nav aria-label="Page">
          <h2>Page</h2>
          <ul><li><a href="#top">Back to top</a></li></ul>
        </nav>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {site.name} · {site.location}</p>
    </footer>
  );
}
