import type { Metadata } from "next";
import Link from "next/link";
import { ProjectArticleLayout } from "@/components/project-article/project-article-layout";
import { finAiCaseStudy } from "@/content/fin-ai-case-study";
import { loraCaseStudy } from "@/content/lora-case-study";
import { movieRecommendationCaseStudy } from "@/content/movie-recommendation-case-study";

export const metadata: Metadata = {
  title: "Projects",
  description: "Three independent machine learning projects with implementation details, evaluation methods, and limitations.",
};

const index = [
  { id: "fin-ai", number: "01", title: "FIN-AI", detail: "CLI-first financial research prototype" },
  { id: "lora-reproduction-study", number: "02", title: "LoRA Reproduction Study", detail: "Controlled local fine-tuning study" },
  { id: "movie-recommendation-system", number: "03", title: "Movie Recommendation System", detail: "Retrieval and ranking application" },
];

export default function ProjectsPage() {
  return (
    <main id="main-content" className="section-shell projects-page">
      <header className="projects-intro"><p className="eyebrow">Selected work</p><h1>Independent projects</h1><p>Three project write-ups cover what was built, how it was evaluated, and what the evidence does not establish.</p></header>
      <nav className="project-index-nav" aria-label="Project write-ups"><ol>{index.map((item) => <li key={item.id}><a href={`#${item.id}`}><span>{item.number}</span><span><strong>{item.title}</strong><small>{item.detail}</small></span><span aria-hidden>↗</span></a></li>)}</ol></nav>
      <ProjectArticleLayout id="fin-ai" embedded study={finAiCaseStudy} />
      <ProjectArticleLayout id="lora-reproduction-study" embedded study={loraCaseStudy} />
      <ProjectArticleLayout id="movie-recommendation-system" embedded study={movieRecommendationCaseStudy} />
      <p className="back-home"><Link className="text-link" href="/">Back to profile</Link></p>
    </main>
  );
}
