import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { getProject, projects } from "@/content/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main-content" className="project-detail-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link className="ul" href="/projects">projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.slug}</span>
      </nav>
      <ProjectCaseStudy project={project} />
      <div className="column">
        <section className="sec" aria-labelledby="next-title">
          <div className="rule" aria-hidden="true" />
          <div className="sec-head"><h2 id="next-title" className="small-title">Next project</h2></div>
          <Link className="card next-card" href={`/projects/${next.slug}`} aria-label={`Next project: ${next.title}`}>
            <span className="art" aria-hidden="true"><b>{next.artWord}</b></span>
            <span className="txt"><small>Case study</small><strong>{next.title}</strong></span>
          </Link>
        </section>
      </div>
    </main>
  );
}
