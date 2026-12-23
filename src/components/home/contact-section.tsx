import { Band } from "@/components/pixel/band";
import { contactIcons } from "@/components/pixel/contact-icons";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { CopyEmailButton } from "@/components/copy-email-button";
import { contactLinks, site } from "@/content/site";
import styles from "./home.module.css";

/** 05 / Contact: big pixel line, email field with copy button, then the GitHub and LinkedIn profiles. */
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
      <ul className={styles.profiles} aria-label="Profiles">
        {contactLinks.filter(({ id }) => id !== "email").map(({ id, label, href, text }) => (
          <li key={id}>
            <a className={styles.profile} href={href} target="_blank" rel="noopener noreferrer">
              <PixelSprite art={contactIcons[id]} scale={3} sticker />
              <span>
                <strong>{label} ↗</strong>
                <span>{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Band>
  );
}
