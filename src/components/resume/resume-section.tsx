import Image from "next/image";
import { Button } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { resume } from "@/content/resume";
import { site } from "@/content/site";
import { Printout } from "./printout";
import styles from "./resume.module.css";

/** 04 / Resume: the short version on a printout, and the way to the full page or the PDF. */
export function ResumeSection() {
  return (
    <Band id="resume" index="04" title="Resume" paper="white" seed={41}>
      <div className={styles.section}>
        <Printout className={styles.short}>
          <p className={styles.shortName}>{site.name}</p>
          <p className={styles.shortTitle}>{site.title}</p>
          <dl className={styles.facts}>
            {resume.short.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </Printout>
        <div>
          <a className={`sheet ${styles.pdf}`} href={site.resume} target="_blank" rel="noopener noreferrer" aria-label="Open the resume PDF in a new tab">
            <span className={`tape ${styles.pdfTape}`} aria-hidden="true" />
            <span className={styles.pdfCrop}>
              <Image src="/resume-preview.png" alt="Page 1 of Rahul Singh's resume" width={909} height={1286} sizes="304px" />
            </span>
          </a>
          <p className={styles.lead}>Read all of it as a web page, or take the two-page PDF with you.</p>
          <div className={styles.actions}>
            <Button href="/resume" variant="primary">Read full resume →</Button>
            <Button href={site.resume} variant="secondary" download>Download PDF</Button>
          </div>
        </div>
      </div>
    </Band>
  );
}
