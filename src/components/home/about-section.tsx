import { SectionHeading } from "@/components/ui";
import { education, site } from "@/content/site";
import styles from "./home.module.css";

/** 01 / About — a short intro on the left, education and location on the right. */
export function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <SectionHeading index="01" title="About" id="about-title" />
      <div className={styles.aboutGrid}>
        <div className={`glass ${styles.aboutCard}`}>
          <p className={styles.aboutIntro}>{site.intro}</p>
        </div>
        <div className={`glass ${styles.aboutCard}`}>
          <div className={styles.eduCard}>
            <h3 className={styles.eduHeading}>Education</h3>
            <p className={styles.eduSchool}>{education.school}</p>
            <p className={styles.eduDetail}>
              {education.degree} · {education.place}
            </p>
            <time className={styles.eduDates} dateTime={education.startDate}>
              {education.dates}
            </time>
          </div>
          <p className={styles.locationRow}>
            <b>Location</b> <span>{site.location}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
