import Link from "next/link";
import { shortLimit, type Project } from "@/content/projects";

const SHOWN_TAGS = 4;

/** The compact green pixel-word card shared by the home page and the project index. */
export function ProjectCard({ project, level = 3, linkTitle = false }: { project: Project; level?: 2 | 3; linkTitle?: boolean }) {
  const Heading = level === 2 ? "h2" : "h3";
  const hidden = project.tools.length - SHOWN_TAGS;
  return (
    <li className="card project-card">
      <div className="art" aria-hidden="true"><span className="chip">{project.role}</span><b>{project.artWord}</b></div>
      <div className="card-body">
        <Heading>{linkTitle ? <Link href={`/projects/${project.slug}`}>{project.title}</Link> : project.title}</Heading>
        <p className="one">{project.summary}</p>
        <ul className="tags" aria-label={`${project.title} tools`}>
          {project.tools.slice(0, SHOWN_TAGS).map((tool) => <li key={tool}>{tool}</li>)}
          {hidden > 0 ? <li className="more" title={project.tools.slice(SHOWN_TAGS).join(", ")}>+{hidden}</li> : null}
        </ul>
        <dl className="stats">
          {project.headline.slice(0, 2).map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="limit"><b>Limit.</b> {shortLimit(project)}</p>
        <div className="links">
          <Link className="pill pill-green" href={`/projects/${project.slug}`} aria-label={`Read ${project.title} case study`}>Case study</Link>
          <a className="pill pill-light" href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository on GitHub`}>View code</a>
          {project.liveDemo ? (
            <a className="pill pill-dark" href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} live demo`}>Live demo</a>
          ) : null}
        </div>
      </div>
    </li>
  );
}
