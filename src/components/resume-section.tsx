import Image from "next/image";
import { Button, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";
import styles from "./home/home.module.css";

/**
 * 05 / Resume — a one-line panel (PDF icon, title, download / view buttons) with the inline
 * viewer kept in a collapsible Preview. The PDF is two pages, so the title carries no page count.
 */
export function ResumeSection() {
  return (
    <section id="resume" className={styles.section} aria-labelledby="resume-title">
      <SectionHeading index="05" title="Resume" id="resume-title" />
      <div className={styles.resumePanel}>
        <div className={styles.resumePanelLeft}>
          <span className={styles.pdfIcon} aria-hidden="true">
            PDF
          </span>
          <h3 className={styles.resumeTitle}>Resume</h3>
        </div>
        <div className={styles.resumeActions}>
          <Button href={site.resume} variant="primary" download>
            Download PDF
          </Button>
          <Button href={site.resume} variant="secondary" external>
            View online
          </Button>
        </div>
      </div>
      <details className={styles.previewDetails}>
        <summary className={styles.detailsSummary}>Preview</summary>
        <div className={styles.resumeFrame}>
          <iframe className={styles.resumeViewer} src={`${site.resume}#view=FitH&toolbar=0`} title="Resume PDF viewer" loading="lazy" />
          <a
            className={styles.resumePreviewLink}
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the resume PDF in a new tab"
          >
            <Image
              src="/resume-preview.png"
              alt="Page 1 of Rahul Singh's resume"
              width={909}
              height={1286}
              sizes="(max-width: 900px) 80vw, 640px"
            />
          </a>
        </div>
      </details>
    </section>
  );
}
