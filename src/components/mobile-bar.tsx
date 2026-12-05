import { site } from "@/content/site";

/** Fixed bottom bar, shown by CSS under 640px. */
export function MobileBar() {
  return (
    <div className="mobile-bar" role="group" aria-label="Quick contact">
      <a className="pill pill-green" href={`mailto:${site.email}`}>Email</a>
      <a className="pill pill-light" href={site.resume} download="Rahul-Singh-Resume.pdf">Resume</a>
    </div>
  );
}
