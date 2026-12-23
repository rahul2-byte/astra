import Link from "next/link";
import { FooterFlowers } from "@/components/footer-flowers";
import { navItems, site } from "@/content/site";
import styles from "./home/home.module.css";

/** Compact solid footer: one row (wordmark, nav, socials, copyright) under an interactive pixel-flower strip. */
export function Footer() {
  return (
    <footer className={styles.siteFooter} data-bg-quiet>
      <FooterFlowers />
      <div className={styles.footerRow}>
        <p className={styles.footerBrand}>{site.name.toLowerCase()}</p>
        <nav className={`${styles.footerLinks} ${styles.footerNav}`} aria-label="Sections">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className={styles.footerLink} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className={styles.footerLinks} aria-label="Elsewhere">
          <ul>
            <li>
              <a className={styles.footerLink} href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className={styles.footerLink} href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className={styles.footerLink} href={`mailto:${site.email}`}>
                Email
              </a>
            </li>
          </ul>
        </nav>
        <p className={styles.copyright}>© 2026 {site.name} · {site.location}</p>
        <p className={styles.footerNote}>This site records visits, with Vercel Analytics and Orion, to see which pages are useful.</p>
      </div>
    </footer>
  );
}
