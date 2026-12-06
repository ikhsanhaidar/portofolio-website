import { notFound } from 'next/navigation';
import { portfolio as p } from '../../../data/portfolio';
import { getDetailProjects, nextProject } from '../../../lib/projects';
import Arrow from '../../../components/Arrow';
import TechIcon from '../../../components/TechIcon';
import StickyColumn from '../../../components/StickyColumn';
import MaskText from '../../../components/motion/MaskText';
import TransitionLink from '../../../components/motion/TransitionLink';
import { publicAsset } from '../../../lib/assets';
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
  const cover = publicAsset(project.cover?.src);
  const next = nextProject(project.slug);
  const sections = [
    { label: p.labels.overview, paragraphs: project.overview },
    { label: p.labels.approach, paragraphs: project.approach },
    { label: p.labels.evaluation, paragraphs: project.evaluation },
    { label: p.labels.limitations, paragraphs: project.limitations },
  ];
  return (
    <article className="project-page">
      <StickyColumn className="project-info">
        <MaskText as="h1" className="project-title" lines={[project.title]} />
        <dl className="project-meta">
          <div>
            <dt>{p.labels.type}</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>{p.labels.status}</dt>
            <dd>{project.status}</dd>
          </div>
          {(project.repositoryUrl || project.demoUrl) && (
            <div>
              <dt>{p.labels.link}</dt>
              <dd className="project-links">
                {project.repositoryUrl && (
                  <a href={project.repositoryUrl}>
                    {p.labels.repository} <Arrow diagonal />
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl}>
                    {p.labels.demo} <Arrow diagonal />
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
        <p className="project-summary">{project.summary}</p>
        {sections.map(section => (
          <section key={section.label} className="project-section">
            <h2>{section.label}</h2>
            {section.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </StickyColumn>

      <div className="project-media">
        {/* Mockup laptop penuh di bingkai pertama, lalu screenshot halaman penuh di bingkai abu-abu. */}
        {cover && project.cover && (
          <div className="project-frame project-frame-mockup">
            <img src={cover} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} />
          </div>
        )}
        {project.gallery.map(image => {
          const src = publicAsset(image.src);
          return (
            src && (
              <div key={image.src} className="project-frame">
                <img src={src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
              </div>
            )
          );
        })}
      </div>

      <StickyColumn as="aside" className="project-aside">
        {project.highlights.length > 0 && (
          <section>
            <h2>{p.labels.contributions}</h2>
            <ol className="project-highlights">
              {project.highlights.map(highlight => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ol>
          </section>
        )}
        {project.metrics.length > 0 && (
          <section>
            <h2>{p.labels.results}</h2>
            <dl className="project-metrics">
              {project.metrics.map(metric => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                  {metric.context && <dd className="metric-context">{metric.context}</dd>}
                </div>
              ))}
            </dl>
          </section>
        )}
        <section>
          <h2>{p.labels.technology}</h2>
          <ul className="project-tech">
            {project.stack.map(tech => (
              <li key={tech}>
                <TechIcon name={tech} />
                {tech}
              </li>
            ))}
          </ul>
        </section>
        <TransitionLink className="project-next" href={`/projects/${next.slug}/`}>
          <span className="project-next-label">
            {p.labels.next} <Arrow diagonal />
          </span>
          <span className="project-next-title">{next.shortTitle}</span>
        </TransitionLink>
      </StickyColumn>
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
