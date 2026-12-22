import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { CopyEmailButton } from "@/components/copy-email-button";
import { site } from "@/content/site";
import styles from "./home.module.css";

/** 05 / Contact: big pixel line, email field with copy button, socials and phone. */
export function ContactSection() {
  return (
    <Band id="contact" index="05" title="Contact" paper="last" seed={59}>
      <p className={styles.contactTitle}>
        want to talk?{" "}
        <span className={styles.contactAccent}>write to me.</span>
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
    </Band>
  );
}
