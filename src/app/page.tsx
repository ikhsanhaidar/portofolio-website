import { Fragment } from 'react';
import { portfolio as p } from '../data/portfolio';
import { publicAsset } from '../lib/assets';
import { cx } from '../lib/cx';
import Arrow from '../components/Arrow';
import Icon from '../components/Icon';
import TechIcon from '../components/TechIcon';
import SectionHeading from '../components/SectionHeading';
import ProjectArt from '../components/ProjectArt';
import OrganizationLogo from '../components/OrganizationLogo';
import CredentialCard from '../components/CredentialCard';
import TimelineWalker from '../components/TimelineWalker';

function Hero() {
  const portrait = publicAsset(p.profile.portrait.src);
  const cv = publicAsset(p.profile.cv);
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          <span>{p.profile.headline[0]} </span>
          <span>{p.profile.headline[1]} </span>
          <span>
            <em>{p.profile.headline[2]}</em>
          </span>
        </h1>
        <p className="hero-introduction">{p.profile.introduction}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            <Icon name="briefcase" size={17} />
            {p.labels.explore}
            <Arrow />
          </a>
          {cv && (
            <a className="text-link" href={cv} download>
              <Icon name="download" size={17} />
              {p.labels.cv}
            </a>
          )}
        </div>
        {p.availability.visible && (
          <div className="availability">
            <span className="status-dot" aria-hidden="true"></span>
            <span>{p.availability.label}</span>
          </div>
        )}
        <div className="hero-socials" aria-label={p.labels.elsewhere}>
          <a href={p.contact.github}>
            <Icon name="github" size={18} />
            <span>{p.labels.github}</span>
            <Arrow diagonal />
          </a>
          <a href={p.contact.linkedin}>
            <Icon name="linkedin" size={18} />
            <span>{p.labels.linkedin}</span>
            <Arrow diagonal />
          </a>
          <a href={p.contact.medium}>
            <Icon name="book" size={18} />
            <span>{p.labels.medium}</span>
            <Arrow diagonal />
          </a>
        </div>
      </div>
      <figure className="hero-portrait">
        <div className={cx('portrait-frame', !portrait && 'portrait-fallback')}>
          {portrait ? (
            <img
              src={portrait}
              alt={p.profile.portrait.alt}
              width={p.profile.portrait.width}
              height={p.profile.portrait.height}
              fetchPriority="high"
            />
          ) : (
            <div className="monogram-art" aria-hidden="true">
              <span className="monogram">
                {p.profile.initials}
                <span>.</span>
              </span>
            </div>
          )}
          <div className="portrait-label">
            <span>{p.profile.name}</span>
            <span>
              <Icon name="pin" size={13} />
              {p.profile.location}
            </span>
          </div>
        </div>
        <figcaption>{p.profile.portraitNote}</figcaption>
      </figure>
      <div className="hero-bottom">
        <span>{p.profile.identity}</span>
        <a className="hero-journey" href="/journey/">
          {p.labels.playJourney}
          <Arrow />
        </a>
      </div>
    </section>
  );
}

function Work() {
  const featured = p.projects.filter(project => project.visible && project.featured);
  const additional = p.projects.filter(project => project.visible && !project.featured);
  return (
    <section className="section work-section container" id="work">
      <SectionHeading section={p.sections.work} />
      <div className="featured-projects">
        {featured.map((project, i) => (
          <article key={project.slug} className="featured-project">
            <a
              className="project-art-link"
              href={`/projects/${project.slug}/`}
              aria-label={`${p.labels.details}: ${project.title}`}
            >
              <ProjectArt project={project} />
            </a>
            <div className="project-copy">
              <p className="project-category">
                <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                {project.category}
              </p>
              <h3>
                <a href={`/projects/${project.slug}/`}>{project.shortTitle}</a>
              </h3>
              <p>{project.summary}</p>
              <ul className="tags" aria-label={p.labels.technology}>
                {project.stack.slice(0, 4).map(tech => (
                  <li key={tech}>
                    <TechIcon name={tech} />
                    {tech}
                  </li>
                ))}
              </ul>
              <a className="text-link" href={`/projects/${project.slug}/`}>
                {p.labels.details}
                <Arrow diagonal />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="more-projects">
        <div className="more-heading">
          <h3>{p.labels.moreWork}</h3>
          <a className="text-link" href={p.contact.github}>
            {p.labels.github}
            <Arrow diagonal />
          </a>
        </div>
        {additional.map(project => (
          <article key={project.slug} className="compact-project">
            <p className="project-category">{project.category}</p>
            <h4>
              {project.detailPage ? (
                <a href={`/projects/${project.slug}/`}>{project.shortTitle}</a>
              ) : (
                project.shortTitle
              )}
            </h4>
            <p className="compact-summary">{project.summary}</p>
            {project.detailPage && (
              <a
                className="compact-link"
                href={`/projects/${project.slug}/`}
                aria-label={`${p.labels.details}: ${project.title}`}
              >
                <Arrow diagonal />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container section">
        <SectionHeading section={p.sections.about} />
        <div className="about-grid">
          <div className="about-copy">
            {p.about.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="language-list">
              <span className="eyebrow">{p.labels.languages}</span>
              {p.profile.languages.map(language => (
                <span key={language.name}>
                  {language.name}
                  <small>{language.level}</small>
                </span>
              ))}
            </div>
          </div>
          <aside className="focus-list" id="skills">
            <h3 className="eyebrow">{p.labels.focus}</h3>
            {p.about.focus.map((focus, i) => (
              <div key={focus.title}>
                <span className="focus-index">{String(i + 1).padStart(2, '0')}</span>
                <h4>{focus.title}</h4>
                <p>{focus.description}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="container section journey-section" id="journey">
      <SectionHeading section={p.sections.journey} />
      <div className="timeline">
        <TimelineWalker />
        {p.experiences
          .filter(experience => experience.visible)
          .map(experience => {
            const certificate = publicAsset(experience.certificate);
            return (
              <article
                key={experience.organization}
                className={cx('timeline-entry', !experience.featured && 'timeline-compact')}
              >
                <div className="timeline-meta">
                  <span>{experience.period}</span>
                  <span className="entry-type">{experience.type}</span>
                </div>
                <div className="timeline-content">
                  <div className="experience-heading">
                    <OrganizationLogo name={experience.logo} />
                    <div>
                      <h3>{experience.role}</h3>
                      <p className="organization">{experience.organization}</p>
                    </div>
                  </div>
                  <p>{experience.description}</p>
                  {certificate && (
                    <a className="text-link experience-certificate" href={certificate}>
                      <Icon name="badge" size={17} />
                      {p.labels.certificate}
                      <Arrow diagonal />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="container section education-section" id="education">
      <SectionHeading section={p.sections.education} />
      <div className="education-grid">
        <article className="degree">
          <div className="record-meta">
            <span className="entry-type">{p.labels.degreeStatus}</span>
            <p>{p.education.period}</p>
          </div>
          <div className="record-body">
            <h3>{p.education.institution}</h3>
            <p className="degree-name">{p.education.degree}</p>
            <div className="gpa">
              <span>
                {p.education.gpa}
                <small>{p.education.gpaScale}</small>
              </span>
              <span>{p.labels.gpa}</span>
            </div>
            <p className="eyebrow">{p.labels.coursework}</p>
            <ul className="coursework">
              {p.education.coursework.map(course => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </article>
        <article className="training">
          <div className="record-meta">
            <OrganizationLogo name="asah" />
          </div>
          <div className="record-body">
            <p className="eyebrow">{p.education.training.status}</p>
            <h3>{p.education.training.title}</h3>
            <p className="degree-name">{p.education.training.path}</p>
          </div>
        </article>
      </div>
      <div className="credentials-section" id="credentials">
        <h3 className="credential-heading">{p.education.credentialsLabel}</h3>
        <div className="credentials-grid">
          {p.credentials
            .filter(credential => credential.visible)
            .map((credential, index) => (
              <CredentialCard key={credential.title} credential={credential} index={index} />
            ))}
        </div>
      </div>
    </section>
  );
}

function Research() {
  const entries = p.writing.entries.filter(
    entry => entry.visible && entry.published && entry.url && entry.title.trim(),
  );
  return (
    <section className="research-section" id="research">
      <div className="container section">
        <SectionHeading section={p.sections.research} />
        {p.publication.visible && (
          <article className="publication">
            <div className="record-meta publication-aside">
              <p className="eyebrow">{p.publication.label}</p>
              <p>{p.publication.journal}</p>
              <span className="publication-issue">{p.publication.issue}</span>
            </div>
            <div className="record-body">
              <h3 lang="id">{p.publication.title}</h3>
              <p className="publication-subtitle">{p.publication.subtitle}</p>
              <p>{p.publication.description}</p>
              <p className="authors">
                <span>{p.labels.authors}</span>
                {p.publication.authors.map((author, i) => (
                  <Fragment key={author}>
                    {i > 0 && ', '}
                    {author === p.profile.name ? <strong>{author}</strong> : author}
                  </Fragment>
                ))}
              </p>
              <div className="publication-actions">
                <a className="text-link" href={p.publication.url}>
                  {p.labels.readPublication}
                  <Arrow diagonal />
                </a>
                <a className="text-link secondary" href={p.publication.doi}>
                  {p.labels.doi}
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </article>
        )}
        <article className="thesis-card">
          <div className="record-meta">
            <p className="eyebrow">{p.thesis.label}</p>
          </div>
          <div className="record-body">
            <h3>{p.thesis.title}</h3>
            <p>{p.thesis.description}</p>
            <a className="text-link" href={p.thesis.href}>
              {p.labels.exploreThesis}
              <Arrow diagonal />
            </a>
          </div>
        </article>
        <div className="writing">
          <div>
            <h3>{p.writing.title}</h3>
            <p>{p.writing.description}</p>
          </div>
          <a className="text-link" href={p.contact.medium}>
            {p.writing.action}
            <Arrow diagonal />
          </a>
        </div>
        {entries.map(entry => (
          <article key={entry.url} className="writing-entry">
            <a className="text-link" href={entry.url!}>
              {entry.title}
              <Arrow diagonal />
            </a>
            {entry.date && <p>{entry.date}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <p className="eyebrow">
          <span className="section-number">{p.sections.contact.number}</span>
          {p.sections.contact.label}
        </p>
        <div className="contact-grid">
          <div>
            <h2>{p.contact.title}</h2>
            <p>{p.contact.description}</p>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${p.contact.email}`}>
                <Icon name="mail" size={18} />
                {p.labels.email}
                <Arrow diagonal />
              </a>
              <a className="text-link" href={p.contact.linkedin}>
                {p.labels.linkedin}
                <Arrow diagonal />
              </a>
            </div>
            <a className="contact-email" href={`mailto:${p.contact.email}`}>
              {p.contact.email}
            </a>
          </div>
          <div className="contact-availability">
            {p.availability.visible && (
              <>
                <div className="availability">
                  <span className="status-dot" aria-hidden="true"></span>
                  {p.availability.label}
                </div>
                <p>{p.availability.schedule}</p>
                <p>{p.availability.opportunities}</p>
                <p>{p.availability.modes}</p>
              </>
            )}
            <p className="contact-location">
              <Icon name="pin" size={15} />
              {p.profile.opportunityArea}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Education />
      <Research />
      <Contact />
    </>
  );
}
