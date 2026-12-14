import { Button, StatStrip } from "@/components/ui";
import { AboutSection } from "@/components/home/about-section";
import { WorkSection } from "@/components/home/work-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ResumeSection } from "@/components/resume-section";
import { ContactSection } from "@/components/home/contact-section";
import { site } from "@/content/site";
import styles from "./home/home.module.css";

const heroStats = [
  { value: "4+", label: "years of experience", accent: true },
  { value: "150,000", label: "vehicles · Fuel Analytics" },
  { value: "3", label: "case studies" },
  { value: "Pune, India", label: "location" },
];

export function HomePage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroText} data-bg-quiet>
          <h1 id="home-title" className={styles.heroTitle}>
            <span className={styles.heroGreeting}>Hi, I’m Rahul.</span>
            <span className={styles.heroHeadline}>applied ai / ml engineer</span>
          </h1>
          <p className={styles.heroSummary}>{site.intro}</p>
          <div className={styles.heroActions}>
            <Button href="#projects" variant="primary">
              See projects ↓
            </Button>
            <Button href={site.resume} variant="secondary" download>
              Resume
            </Button>
          </div>
          </div>
          <div className={`glass ${styles.heroStats}`}>
            <StatStrip items={heroStats} />
          </div>
        </section>

        <AboutSection />
        {/* 02 / Work — the Intangles workstreams */}
        <WorkSection />
        <ProjectsSection />
        {/* Skills and Resume render their own sections; their list/panel are the glass cards (home.module.css). */}
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </div>
    </main>
  );
}
