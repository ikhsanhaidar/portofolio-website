import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { portfolio as p } from '../../../data/portfolio';
import { getDetailProjects, nextProject } from '../../../lib/projects';
import Arrow from '../../../components/Arrow';
import Icon from '../../../components/Icon';
import TechIcon from '../../../components/TechIcon';
import ProjectArt from '../../../components/ProjectArt';
import { buildMetadata } from '../../../lib/metadata';

type Params = { slug: string };

/** Dijalankan saat build: satu halaman statis per proyek yang punya halaman detail. */
export function generateStaticParams(): Params[] {
  return getDetailProjects(p.projects).map(project => ({ slug: project.slug }));
}

/** Slug di luar daftar di atas tidak dibuat sama sekali. */
export const dynamicParams = false;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getDetailProjects(p.projects).find(item => item.slug === slug);
  if (!project) notFound();
  const next = nextProject(project.slug);
  const sections = [
    { label: p.labels.overview, paragraphs: project.overview },
    { label: p.labels.approach, paragraphs: project.approach },
    { label: p.labels.evaluation, paragraphs: project.evaluation },
    { label: p.labels.limitations, paragraphs: project.limitations },
  ];
  return (
    <article className="container project-page">
      <a className="text-link back-link" href="/#work">
        <span aria-hidden="true">←</span>
        {p.labels.back}
      </a>
      <header className="project-page-header">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="project-page-links">
          {project.repositoryUrl && (
            <a className="button button-dark" href={project.repositoryUrl}>
              <Icon name="github" size={18} />
              {p.labels.repository}
              <Arrow diagonal />
            </a>
          )}
          {project.demoUrl && (
            <a className="text-link" href={project.demoUrl}>
              {p.labels.demo}
              <Arrow diagonal />
            </a>
          )}
        </div>
      </header>
      <ProjectArt project={project} large />
      {project.cover && (
        <p className="implementation-caption">
          <span>Application implementation · supplied screenshot</span>
          <a className="text-link" href={project.cover.src}>
            Open full screenshot
            <Arrow diagonal />
          </a>
        </p>
      )}
      <div className="project-body">
        <aside className="project-sidebar">
          <h2 className="eyebrow">{p.labels.technology}</h2>
          <ul className="tags">
            {project.stack.map(tech => (
              <li key={tech}>
                <TechIcon name={tech} />
                {tech}
              </li>
            ))}
          </ul>
        </aside>
        <div className="project-narrative">
          {sections.map((section, i) => (
            <Fragment key={section.label}>
              <section>
                <h2>{section.label}</h2>
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.label === p.labels.evaluation && project.metrics.length > 0 && (
                  <dl className="project-metrics">
                    {project.metrics.map(metric => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd>{metric.value}</dd>
                        {metric.context && <dd className="metric-context">{metric.context}</dd>}
                      </div>
                    ))}
                  </dl>
                )}
              </section>
              {i === 1 && project.highlights.length > 0 && (
                <section>
                  <h2>{p.labels.highlights}</h2>
                  <ul className="highlights-list">
                    {project.highlights.map(highlight => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </section>
              )}
            </Fragment>
          ))}
        </div>
      </div>
      {next && (
        <a className="next-project" href={`/projects/${next.slug}/`}>
          <span>
            <span className="eyebrow">{p.labels.nextProject}</span>
            <span className="next-title">{next.shortTitle}</span>
          </span>
          <Arrow diagonal />
        </a>
      )}
    </article>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getDetailProjects(p.projects).find(item => item.slug === slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — ${p.profile.name}`,
    description: project.summary,
    path: `/projects/${project.slug}/`,
  });
}
