import { portfolio as p } from '../../data/portfolio';
import TechIcon from '../TechIcon';
import OrganizationLogo from '../OrganizationLogo';

/** Versi ringkas tiap bagian untuk panel Journey; label tautan diambil dari p.labels. */
export default function JourneyPanelContent({ id }: { id: string }) {
  if (id === 'home')
    return (
      <div className="journey-home-content">
        <img
          src={p.profile.portrait.src}
          alt={p.profile.portrait.alt}
          width={p.profile.portrait.width}
          height={p.profile.portrait.height}
          loading="lazy"
        />
        <div>
          <p className="eyebrow">{p.profile.identity}</p>
          <h3>{p.profile.name}</h3>
          <p>{p.profile.introduction}</p>
          <p>{p.profile.location}</p>
          <ul className="tags">
            {p.profile.disciplines.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="text-link" href={p.profile.cv} download>{`${p.labels.cv} ↗`}</a>
        </div>
      </div>
    );

  if (id === 'experience')
    return (
      <div className="journey-content-list">
        {p.experiences
          .filter(x => x.visible)
          .map(x => (
            <article key={x.organization}>
              <div className="journey-item-heading">
                <OrganizationLogo name={x.logo} />
                <div>
                  <p className="eyebrow">{x.period}</p>
                  <h3>{x.role}</h3>
                  <p className="journey-accent">{x.organization}</p>
                </div>
              </div>
              <p>{x.description}</p>
              {x.certificate && <a className="text-link" href={x.certificate}>{`${p.labels.certificate} ↗`}</a>}
            </article>
          ))}
      </div>
    );

  if (id === 'projects')
    return (
      <div className="journey-project-grid">
        {p.projects
          .filter(x => x.visible)
          .map(x => (
            <article key={x.slug}>
              {x.cover && (
                <img src={x.cover.src} alt={x.cover.alt} width={x.cover.width} height={x.cover.height} loading="lazy" />
              )}
              <div>
                <p className="eyebrow">{x.category}</p>
                <h3>{x.title}</h3>
                <p>{x.summary}</p>
                <ul className="tags">
                  {x.stack.slice(0, 3).map(tech => (
                    <li key={tech}>
                      <TechIcon name={tech} />
                      {tech}
                    </li>
                  ))}
                </ul>
                {x.detailPage ? (
                  <a className="text-link" href={`/projects/${x.slug}/`}>{`${p.labels.details} ↗`}</a>
                ) : (
                  <p className="journey-status">COURSEWORK / LEARNING IN PRACTICE</p>
                )}
              </div>
            </article>
          ))}
      </div>
    );

  if (id === 'research')
    return (
      <div className="journey-content-list">
        {p.publication.visible && (
          <article>
            <p className="eyebrow">Co-authored journal article</p>
            <h3 lang="id">{p.publication.title}</h3>
            <p>{p.publication.description}</p>
            <p>{p.publication.journal}</p>
            <a className="text-link" href={p.publication.url}>{`${p.labels.readPublication} ↗`}</a>
          </article>
        )}
        <article>
          <p className="eyebrow">{p.thesis.label}</p>
          <h3>{p.thesis.title}</h3>
          <p>{p.thesis.description}</p>
          <a className="text-link" href={p.thesis.href}>{`${p.labels.exploreThesis} ↗`}</a>
        </article>
      </div>
    );

  if (id === 'skills')
    return (
      <div className="journey-content-list">
        {p.about.focus.map(x => (
          <article key={x.title}>
            <h3>{x.title}</h3>
            <p>{x.description}</p>
          </article>
        ))}
        <article>
          <OrganizationLogo name="asah" />
          <h3>{p.education.training.title}</h3>
          <p>
            {p.education.training.path} · {p.education.training.status}
          </p>
          <a className="text-link" href="/#credentials" data-normal-section="">
            See certificates & learning records ↗
          </a>
        </article>
      </div>
    );

  if (id === 'contact')
    return (
      <div className="journey-contact">
        <p className="eyebrow">The next chapter</p>
        <h3>{p.contact.title}</h3>
        <p>{p.contact.description}</p>
        <a className="button journey-primary" href={`mailto:${p.contact.email}`}>{`${p.labels.email} ↗`}</a>
        <a className="text-link" href={p.contact.linkedin}>{`${p.labels.linkedin} ↗`}</a>
        <a className="contact-email" href={`mailto:${p.contact.email}`}>
          {p.contact.email}
        </a>
        <p>{p.availability.opportunities}</p>
        <p>{p.profile.opportunityArea}</p>
      </div>
    );

  return null;
}
