import Link from "next/link";
import { resume, type ResumeEntry } from "@/content/resume";
import { education, site } from "@/content/site";
import styles from "./resume.module.css";

/** Turns **key facts** into bold text. */
function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <article className={styles.entry}>
      <h3>
        {entry.title}
        {entry.note ? <span className={styles.note}>{entry.note}</span> : null}
      </h3>
      <ul>
        {entry.bullets.map((bullet) => <li key={bullet}><Rich text={bullet} /></li>)}
      </ul>
      {entry.href && entry.repository ? (
        <p className={styles.entryLinks}>
          <Link href={entry.href}>Case study →</Link>
          <a href={entry.repository} target="_blank" rel="noopener noreferrer">{entry.repository.replace("https://", "")} ↗</a>
        </p>
      ) : null}
    </article>
  );
}

const link = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

/** The whole resume as a web page. Same words as the PDF. */
export function ResumeDocument() {
  const { job } = resume;
  return (
    <div className={styles.document}>
      <header className={styles.head}>
        <p className={styles.headName}>{site.name}</p>
        <p className={styles.headTitle}>{site.title}</p>
        <ul className={styles.contact} aria-label="Contact details">
          <li>{site.location}</li>
          <li><a href={site.phoneHref}>{site.phone}</a></li>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">{link(site.linkedin)}</a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer">{link(site.github)}</a></li>
        </ul>
      </header>

      <section aria-labelledby="r-summary">
        <h2 id="r-summary">Summary</h2>
        <p className={styles.summary}><Rich text={resume.summary} /></p>
      </section>

      <section aria-labelledby="r-skills">
        <h2 id="r-skills">Skills</h2>
        <dl className={styles.skills}>
          {resume.skills.map(({ title, items }) => <div key={title}><dt>{title}</dt><dd>{items}</dd></div>)}
        </dl>
      </section>

      <section aria-labelledby="r-experience">
        <h2 id="r-experience">Experience</h2>
        <div className={styles.job}>
          <p className={styles.jobTitle}>{job.title}, {job.company}</p>
          <p><time dateTime={job.start}>{job.dates}</time> · {job.place}</p>
        </div>
        {resume.work.map((entry) => <Entry key={entry.title} entry={entry} />)}
      </section>

      <section aria-labelledby="r-projects">
        <h2 id="r-projects">AI and machine learning projects</h2>
        {resume.projects.map((entry) => <Entry key={entry.title} entry={entry} />)}
      </section>

      <section aria-labelledby="r-education">
        <h2 id="r-education">Education</h2>
        <div className={styles.job}>
          <p className={styles.jobTitle}>{education.degree}</p>
          <p><time dateTime={education.startDate}>{education.dates}</time> · {education.school}, {education.place}</p>
        </div>
      </section>
    </div>
  );
}
