import Image from "next/image";
import { site } from "@/content/site";
import { SectionHead } from "@/components/section-head";

const download = "Rahul-Singh-Resume.pdf";

/** An inline PDF viewer on wide screens; on phones a compact panel with a page-1 preview. */
export function ResumeSection() {
  return (
    <section id="resume" className="sec" aria-labelledby="resume-title">
      <SectionHead id="resume-title" number="05" title="Resume" />
      <div className="resume-grid">
        <div className="resume-frame">
          <iframe className="resume-viewer" src={`${site.resume}#view=FitH&toolbar=0`} title="Resume PDF viewer" loading="lazy" />
          <a className="resume-preview" href={site.resume} target="_blank" rel="noopener noreferrer" aria-label="Open the resume PDF in a new tab">
            <Image src="/resume-preview.png" alt="Page 1 of Rahul Singh's resume" width={909} height={1286} sizes="(max-width: 720px) 80vw, 420px" />
          </a>
        </div>
        <div className="resume-actions">
          <p className="resume-note">Read it here, or keep a copy.</p>
          <a className="pill pill-green pill-lg" href={site.resume} download={download}>Download resume</a>
          <a className="pill pill-dark pill-lg" href={site.resume} target="_blank" rel="noopener noreferrer">Open in new tab</a>
        </div>
      </div>
    </section>
  );
}
