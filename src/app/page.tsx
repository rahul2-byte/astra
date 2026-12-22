import { HomePage } from "@/components/home-page";
import { education, site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { getSiteUrl } from "@/lib/site-url";

export const metadata = pageMetadata({ description: site.summary, path: "/", type: "profile" });

/** Tells search engines who the page is about. Every value is also on the page itself. */
const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: "Machine Learning Engineer",
    url: getSiteUrl(),
    worksFor: { "@type": "Organization", name: "Intangles" },
    alumniOf: { "@type": "EducationalOrganization", name: education.school },
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
    sameAs: [site.github, site.linkedin],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <HomePage />
    </>
  );
}
