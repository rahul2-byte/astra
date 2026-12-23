import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { ReadingProgress } from "@/components/case-study/reading-progress";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/page-metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({ title: project.title, description: project.summary, path: `/projects/${slug}`, image: slug, type: "article" });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main-content">
      <ReadingProgress />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link className="ul" href="/projects">projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.slug}</span>
      </nav>
      <ProjectCaseStudy project={project} nextProject={next} />
    </main>
  );
}
