import { Button } from "@/components/ui";
import { DigitPad } from "@/components/home/digit-pad";
import { WorkSection } from "@/components/home/work-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ResumeSection } from "@/components/resume-section";
import { ContactSection } from "@/components/home/contact-section";
import { CountUp } from "@/components/interactive/count-up";
import { DraggableSticker } from "@/components/pixel/draggable-sticker";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import styles from "./home/home.module.css";

export function HomePage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroMain}>
          <div className={styles.heroText}>
            <h1 id="home-title" className={styles.heroTitle}>
              <span className={styles.heroGreeting}>Hi, I’m Rahul.</span>
              <span className={styles.heroHeadline}>
                applied ai / <span className={styles.marker}>ml engineer</span>
              </span>
            </h1>
            <p className={styles.heroSummary}>{site.intro}</p>
            <p className={styles.heroWhere}>Machine Learning Engineer at Intangles, {site.location}</p>
            <div className={styles.heroActions}>
              <Button href="#projects" variant="primary">
                See projects ↓
              </Button>
              <Button href={site.resume} variant="secondary" download>
                Resume
              </Button>
              {/* Phones already have Email in the fixed bottom bar. */}
              <span className={styles.wideOnly}>
                <Button href="#contact" variant="secondary">
                  Contact
                </Button>
              </span>
            </div>
            <DraggableSticker art="popcorn" scale={5} className={styles.stickerA} />
            <DraggableSticker art="pump" scale={5} className={styles.stickerB} />
          </div>
          <DigitPad />
        </div>
        <ul className={styles.notes} aria-label="At a glance">
          {experience.highlights.map(({ value, label }) => (
            <li key={label} data-sheet>
              <span className="tape" aria-hidden="true" />
              <CountUp value={value} className={styles.noteValue} />
              <span className={styles.noteLabel}>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <WorkSection />
      <ProjectsSection />
      <SkillsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
