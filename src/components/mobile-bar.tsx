import { Button } from "@/components/ui";
import { site } from "@/content/site";
import styles from "./home/home.module.css";

/** Fixed bottom bar, shown under 640px. */
export function MobileBar() {
  return (
    <div className={styles.mobileBar} role="group" aria-label="Quick contact" data-bg-quiet>
      <Button href={`mailto:${site.email}`} variant="primary">
        Email
      </Button>
      <Button href={site.github} variant="secondary" external>
        GitHub
      </Button>
      <Button href="/resume" variant="secondary">
        Resume
      </Button>
    </div>
  );
}
