import Link from "next/link";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { technologyGroups } from "@/content/technologies";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { ProjectCard } from "@/components/project-card";
import { SectionHead } from "@/components/section-head";
import { FlowDiagram } from "@/components/flow-diagram";
import { ResumeSection } from "@/components/resume-section";

export function HomePage() {
  return (
    <main id="main-content" className="home-main">
      <section className="hero" aria-labelledby="home-title">
        <HeroBackdrop />
        <div className="hero-copy">
          <p className="hero-pitch" data-hero-safe="text">{site.role}</p>
          <div className="hero-cta" data-hero-safe>
            <a className="pill pill-green" href={`mailto:${site.email}`}>Email me</a>
            <a className="pill pill-dark" href={site.resume} download="Rahul-Singh-Resume.pdf">Download resume</a>
          </div>
          <nav className="hero-social" aria-label="Social links" data-hero-safe>
            <a className="ul" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="ul" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </nav>
        </div>
        <h1 id="home-title" className="hero-title">
          <span className="hero-hi" data-hero-safe="text">Hi, I’m Rahul.</span>
          <span className="line" data-hero-safe="text"><span>applied ai /</span></span>
          <span className="line" data-hero-safe="text"><span>ml engineer</span></span>
        </h1>
      </section>

      <div className="column">
        <section id="about" className="sec" aria-labelledby="about-title">
          <SectionHead id="about-title" number="01" title="About" action={<a className="pill pill-dark" href="#contact">Get in touch</a>} />
          <p className="desc">Production vehicle-telemetry models and an internal RAG recommender, built at Intangles in {site.location}.</p>
          <div className="about-grid">
            <div className="about-main">
              <p className="about-copy">{site.intro}</p>
              <p className="about-where"><b>Location</b> {site.location}</p>
            </div>
            <div className="education">
              <h3>Education</h3>
              <p><span>Government Polytechnic Kashipur</span></p>
              <p><span>Diploma in Computer Science and Engineering · Uttarakhand, India</span></p>
              <p><time dateTime="2018-07">Jul 2018 – Sep 2021</time></p>
            </div>
          </div>
          <ul className="metrics" aria-label="At a glance">
            {experience.highlights.map(({ value, label }) => <li key={value}><b>{value}</b><span>{label}</span></li>)}
          </ul>
        </section>

        <section id="experience" className="sec" aria-labelledby="experience-title">
          <SectionHead id="experience-title" number="02" title="Experience" />
          <article aria-label="Machine Learning Engineer at Intangles">
            <header className="org">
              <p>Intangles · Machine Learning Engineer · Pune, India</p>
              <time dateTime="2022-04">{experience.dates}</time>
            </header>
            <ul className="outcomes" aria-label="Fuel Analytics scale">
              {/* The first outcome (150,000 vehicles) leads the at-a-glance strip above. */}
              {experience.outcomes.slice(1).map(({ value, label }) => <li key={value}><strong>{value}</strong> {label}</li>)}
            </ul>
            <ul className="experience-workstreams">
              {experience.workstreams.map(({ title, points, tags, flow }) => (
                <li className="card xp-card" key={title}>
                  <div className="xp-body">
                    <h3>{title}</h3>
                    <ul className="experience-points">
                      {points.map((point, index) => (
                        <li key={point} className={index === points.length - 1 ? "result" : undefined}>
                          <span className="lbl">{index === points.length - 1 ? "Result" : "Built"}</span>{point}
                        </li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label={`${title} stack`}>{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  </div>
                  <FlowDiagram title={title} nodes={flow} />
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section id="projects" className="sec" aria-labelledby="projects-title">
          <SectionHead id="projects-title" number="03" title="Independent projects" action={<Link className="pill pill-dark" href="/projects">Browse all projects</Link>} />
          <p className="desc">Each project shows its numbers and its limits side by side.</p>
          <ol className="cards" aria-label="Selected projects">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </ol>
        </section>

        <section id="skills" className="sec" aria-labelledby="technology-title">
          <SectionHead id="technology-title" number="04" title="Skills & tools" />
          <ul className="technology-groups">
            {technologyGroups.map(({ title, items }) => (
              <li className="row compact" key={title}>
                <h3>{title}</h3>
                <p className="technology-copy">{items.map(({ name }) => name).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <ResumeSection />

        <section id="contact" className="sec contact" aria-labelledby="contact-title">
          <SectionHead id="contact-title" number="06" title="Contact" />
          <p className="big" aria-hidden="true">let’s talk</p>
          <p className="sub">About your ML team.</p>
          <div className="mail-row">
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmailButton email={site.email} />
          </div>
          <ul className="clist">
            <li><span className="k">Phone</span><a className="ul" href={site.phoneHref} aria-label={`Phone ${site.phone}`}>{site.phone}</a></li>
            <li><span className="k">LinkedIn</span><a className="ul" href={site.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/-rahul-singh22</a></li>
            <li><span className="k">GitHub</span><a className="ul" href={site.github} target="_blank" rel="noopener noreferrer">github.com/rahul2-byte</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
