import { Button, SectionHeading } from "@/components/ui";
import { CopyEmailButton } from "@/components/copy-email-button";
import { site } from "@/content/site";
import styles from "./home.module.css";

/** 06 / Contact — big pixel line, email field with copy button, socials and phone. */
export function ContactSection() {
  return (
    <section id="contact" className={`${styles.section} ${styles.contactSection}`} aria-labelledby="contact-title">
      <SectionHeading index="06" title="Contact" id="contact-title" />
      <div className={`glass ${styles.contactCard}`}>
      <p className={styles.contactTitle}>
        let&apos;s build something <span className={styles.contactAccent}>measurable.</span>
      </p>
      <div className={styles.emailRow}>
        <a className={styles.emailField} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <CopyEmailButton email={site.email} />
      </div>
      <div className={styles.contactButtons}>
        <Button href={site.linkedin} variant="secondary" external>
          LinkedIn ↗
        </Button>
        <Button href={site.github} variant="secondary" external>
          GitHub ↗
        </Button>
        <Button href={site.phoneHref} variant="secondary">
          {site.phone}
        </Button>
      </div>
      </div>
    </section>
  );
}
