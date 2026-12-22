import { Button, StatStrip } from "@/components/ui";
import { FuelDemo } from "@/components/home/fuel-demo";
import { WorkSection } from "@/components/home/work-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ResumeSection } from "@/components/resume-section";
import { ContactSection } from "@/components/home/contact-section";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import styles from "./home/home.module.css";

const heroStats = experience.highlights.map((item, index) => ({ ...item, accent: index === 0 }));

export function HomePage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroMain} data-bg-quiet>
            <div className={styles.heroText}>
              <h1 id="home-title" className={styles.heroTitle}>
                <span className={styles.heroGreeting}>Hi, I’m Rahul.</span>
                <span className={styles.heroHeadline}>applied ai / ml engineer</span>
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
            </div>
            <FuelDemo />
          </div>
          <StatStrip items={heroStats} />
        </section>

        <WorkSection />
        <ProjectsSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </div>
    </main>
  );
}
