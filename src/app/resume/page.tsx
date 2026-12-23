import { Button } from "@/components/ui";
import { CopyResumeButton } from "@/components/resume/copy-resume-button";
import { Printout } from "@/components/resume/printout";
import { ResumeDocument } from "@/components/resume/resume-document";
import styles from "@/components/resume/resume.module.css";
import { resumeText } from "@/content/resume";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Resume",
  description: "Resume of Rahul Singh, machine learning engineer in Pune, India: LLM and vehicle analytics work at Intangles, projects, skills and education.",
  path: "/resume",
  type: "profile",
});

export default function ResumePage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.pageTop}>
        <h1 className={styles.pageTitle}>Resume</h1>
        <div className={styles.actions}>
          <Button href={site.resume} variant="primary" download>Download PDF</Button>
          <CopyResumeButton text={resumeText()} />
        </div>
      </div>
      <Printout>
        <ResumeDocument />
      </Printout>
    </main>
  );
}
