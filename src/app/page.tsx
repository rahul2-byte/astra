import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { StackPill } from "@/components/case-study/stack-pill";
import { site } from "@/content/site";
import { homeProjects } from "@/content/home";

const title = "Rahul Singh — Machine Learning Engineer | Applied AI | Recommendation Systems";
const description =
  "Machine Learning Engineer with 4+ years of production experience building telemetry analytics, detection systems, recommendation systems, and applied AI workflows.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
  },
};

export default function Home() {
  return (
    <main id="main-content" className="section-shell home-page">
      <section className="home-hero" aria-labelledby="intro-title">
        <p className="eyebrow">Machine Learning Engineer <span>·</span> Pune, India</p>
        <h1 id="intro-title">I build practical ML systems for real-world data.</h1>
        <p className="hero-copy">I’m Rahul Singh, a Machine Learning Engineer at Intangles. My work spans production telemetry analytics and independent projects in applied AI and recommendation systems.</p>
        <div className="hero-actions">
          <Link className="btn-primary" href="/projects">View selected work <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
          <a className="text-link" href={site.resume} download="Rahul-Singh-ML-Engineer-Resume.pdf"><Download aria-hidden className="h-4 w-4" /> Résumé PDF</a>
        </div>
        <ul className="skill-list" aria-label="Selected skills">{["Python", "Production ML", "Telemetry", "Applied AI", "FastAPI", "LightGBM"].map((skill) => <li key={skill}><StackPill>{skill}</StackPill></li>)}</ul>
      </section>

      <section className="experience-panel" aria-labelledby="experience-title">
        <div><p className="eyebrow">Professional experience · April 2022–present</p><h2 id="experience-title">Machine Learning Engineer at Intangles</h2><p>Improving fuel-event detection and data quality across noisy OBD telemetry, including DBSCAN + LOESS detection, SMA smoothing, and fuel/GPS data-loss checks.</p></div>
        <ul className="experience-evidence"><li><strong>±2%</strong><span>fuel-volume estimate discrepancy against customer logs</span></li><li><strong>~15%</strong><span>fewer false-positive alerts</span></li></ul>
        <p className="evidence-note">Reported professional outcomes; detailed underlying evaluation data is not public.</p>
      </section>

      <section className="home-projects" aria-labelledby="projects-title">
        <div className="section-heading"><div><p className="eyebrow">Independent work</p><h2 id="projects-title">Selected projects</h2></div><Link className="text-link" href="/projects">All project write-ups <ArrowUpRight aria-hidden className="h-4 w-4" /></Link></div>
        <ol className="project-index" aria-label="Selected projects">{homeProjects.map((project, index) => <li key={project.title}><span className="project-number">0{index + 1}</span><div><h3>{project.title}</h3><p>{project.problem}</p><ul className="skill-list" aria-label={`${project.title} technologies`}>{project.stack.slice(0, 5).map((item) => <li key={item}><StackPill>{item}</StackPill></li>)}</ul></div><Link className="text-link project-link" href={project.href} aria-label={`Read ${project.title} write-up`}><ArrowUpRight aria-hidden className="h-5 w-5" /></Link></li>)}</ol>
      </section>

      <section className="contact-row" id="contact" aria-labelledby="contact-title"><div><p className="eyebrow">Get in touch</p><h2 id="contact-title">Contact</h2></div><div className="contact-links"><a href={`mailto:${site.email}`}><Mail aria-hidden className="h-4 w-4" />{site.email}</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight aria-hidden className="h-4 w-4" /></a><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden className="h-4 w-4" /></a></div></section>
    </main>
  );
}
