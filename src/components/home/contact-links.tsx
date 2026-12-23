import { contactIcons } from "@/components/pixel/contact-icons";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { contactLinks } from "@/content/site";
import styles from "./home.module.css";

/** Email, GitHub and LinkedIn in one row, for a reader who wants to check or write straight away. */
export function ContactLinks() {
  return (
    <ul className={styles.contactLinks} aria-label="Contact and profiles">
      {contactLinks.map(({ id, label, href }) => (
        <li key={id}>
          <a href={href} {...(id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
            <PixelSprite art={contactIcons[id]} scale={2} sticker />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
