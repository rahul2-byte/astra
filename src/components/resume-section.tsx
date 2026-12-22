import Image from "next/image";
import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { education, site } from "@/content/site";
import styles from "./home/home.module.css";

/** 04 / Resume: page 1 as a thumbnail, download and view links, and education. */
export function ResumeSection() {
  return (
    <Band id="resume" index="04" title="Resume" paper="white" seed={41}>
      <div className={styles.resumePanel}>
        <a className={`sheet ${styles.resumeThumb}`} href={site.resume} target="_blank" rel="noopener noreferrer" aria-label="Open the resume PDF in a new tab">
          <span className={`tape ${styles.resumeTape}`} aria-hidden="true" />
          <span className={styles.resumeCrop}>
            <Image src="/resume-preview.png" alt="Page 1 of Rahul Singh's resume" width={909} height={1286} sizes="(max-width: 767px) 90vw, 420px" />
          </span>
        </a>
        <div className={styles.resumeBody}>
          <p className={styles.resumeLead}>Two pages covering my work at Intangles, <span className={styles.nowrap}>FIN-AI</span>, the LoRA study and the skills above.</p>
          <div className={styles.resumeActions}>
            <Button href={site.resume} variant="primary" download>
              Download PDF
            </Button>
            <Button href={site.resume} variant="secondary" external>
              View online ↗
            </Button>
          </div>
          <div className={styles.education}>
            <h3>Education</h3>
            <p className={styles.eduSchool}>{education.school}</p>
            <p>{education.degree}, {education.place}</p>
            <time dateTime={education.startDate}>{education.dates}</time>
          </div>
        </div>
      </div>
    </Band>
  );
}
