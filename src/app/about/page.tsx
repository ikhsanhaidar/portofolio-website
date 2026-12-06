import { Fragment } from 'react';
import { ABOUT_ANCHORS, portfolio as p } from '../../data/portfolio';
import { publicAsset } from '../../lib/assets';
import { buildMetadata } from '../../lib/metadata';
import { cx } from '../../lib/cx';
import Arrow from '../../components/Arrow';
import CredentialCard from '../../components/CredentialCard';
import OrganizationLogo from '../../components/OrganizationLogo';
import MaskText from '../../components/motion/MaskText';
import TransitionLink from '../../components/motion/TransitionLink';

export const metadata = buildMetadata({
  path: '/about/',
  title: `About — ${p.profile.name}`,
  description: p.about.paragraphs[0],
});

// Pastikan id seksi di halaman ini tetap sama dengan ABOUT_ANCHORS (dipakai tautan lain).
const [PROFILE, SKILLS, EXPERIENCE, EDUCATION, CREDENTIALS, RESEARCH, CONTACT] = ABOUT_ANCHORS;

function ExternalLink({ href, children, download }: { href: string; children: string; download?: boolean }) {
  return (
    <a className="about-link" href={href} download={download ? '' : undefined}>
      {children} <Arrow diagonal />
    </a>
  );
}

export default function AboutPage() {
  const portrait = publicAsset(p.profile.portrait.src);
  const cv = publicAsset(p.profile.cv);
  const writing = p.writing.entries.filter(
    entry => entry.visible && entry.published && entry.url && entry.title.trim(),
  );
  return (
    <div className="about container">
      <h1 className="sr-only">{p.profile.name}</h1>
      <div className="about-grid">
        <aside className="about-side">
          <div className="about-top">
            <figure className={cx('about-portrait', !portrait && 'portrait-fallback')}>
              {portrait && (
                <img
                  src={portrait}
                  alt={p.profile.portrait.alt}
                  width={p.profile.portrait.width}
                  height={p.profile.portrait.height}
                />
              )}
            </figure>
            <TransitionLink className="about-link about-playground" href="/story/">
              {p.labels.playground} <Arrow diagonal />
            </TransitionLink>
          </div>
          <MaskText as="h2" className="about-cta" lines={[p.contact.title]} />
        </aside>

        <div className="about-main">
          <section id={PROFILE} className="about-bio" aria-label={p.profile.name}>
            {p.about.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about-identity">{p.profile.identity}</p>
          </section>

          <section id={SKILLS} className="about-block" aria-labelledby="skills-title">
            <h2 id="skills-title" className="about-heading sr-only">
              {p.labels.focus}
            </h2>
            <div className="about-groups">
              {p.about.focus.map(focus => (
                <div key={focus.title} className="about-group">
                  <h3 className="about-heading">{focus.title}</h3>
                  <ul>
                    {focus.description.split(', ').map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="about-group">
                <h3 className="about-heading">{p.labels.languages}</h3>
                <ul>
                  {p.profile.languages.map(language => (
                    <li key={language.name}>
                      {language.name} · {language.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id={EXPERIENCE} className="about-block" aria-labelledby="experience-title">
            <h2 id="experience-title" className="about-heading">
              {p.sections.experience.label}
            </h2>
            <ol className="about-rows">
              {p.experiences
                .filter(experience => experience.visible)
                .map(experience => {
                  const certificate = publicAsset(experience.certificate);
                  return (
                    <li key={experience.organization} className="about-row">
                      <div className="about-row-meta">
                        <span>{experience.period}</span>
                        <span className="about-muted">{experience.type}</span>
                      </div>
                      <div className="about-row-body">
                        <div className="about-row-title">
                          <OrganizationLogo name={experience.logo} />
                          <div>
                            <h3>{experience.role}</h3>
                            <p>{experience.organization}</p>
                          </div>
                        </div>
                        <p className="about-muted">{experience.description}</p>
                        {certificate && (
                          <a className="about-link experience-certificate" href={certificate}>
                            {p.labels.certificate} <Arrow diagonal />
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
            </ol>
          </section>

          <section id={EDUCATION} className="about-block" aria-labelledby="education-title">
            <h2 id="education-title" className="about-heading">
              {p.sections.education.label}
            </h2>
            <div className="about-rows">
              <div className="about-row">
                <div className="about-row-meta">
                  <span>{p.education.period}</span>
                  <span className="about-muted">{p.labels.degreeStatus}</span>
                </div>
                <div className="about-row-body">
                  <h3>{p.education.institution}</h3>
                  <p>{p.education.degree}</p>
                  <p className="about-muted">
                    {p.labels.gpa}: {p.education.gpa} {p.education.gpaScale}
                  </p>
                  <p className="about-muted">
                    {p.labels.coursework}: {p.education.coursework.join(', ')}
                  </p>
                </div>
              </div>
              <div className="about-row">
                <div className="about-row-meta">
                  <span className="about-muted">{p.education.training.status}</span>
                </div>
                <div className="about-row-body">
                  <h3>{p.education.training.title}</h3>
                  <p>{p.education.training.path}</p>
                </div>
              </div>
            </div>
          </section>

          <section id={CREDENTIALS} className="about-block" aria-labelledby="credentials-title">
            <h2 id="credentials-title" className="about-heading">
              {p.education.credentialsLabel}
            </h2>
            <div className="about-rows">
              {p.credentials
                .filter(credential => credential.visible)
                .map((credential, index) => (
                  <CredentialCard key={credential.title} credential={credential} index={index} />
                ))}
            </div>
          </section>

          <section id={RESEARCH} className="about-block" aria-labelledby="research-title">
            <h2 id="research-title" className="about-heading">
              {p.sections.research.label}
            </h2>
            <div className="about-rows">
              {p.publication.visible && (
                <article className="about-row">
                  <div className="about-row-meta">
                    <span>{p.publication.label}</span>
                    <span className="about-muted">{p.publication.journal}</span>
                    <span className="about-muted">{p.publication.issue}</span>
                  </div>
                  <div className="about-row-body">
                    <h3 lang="id">{p.publication.title}</h3>
                    <p>{p.publication.subtitle}</p>
                    <p className="about-muted">{p.publication.description}</p>
                    <p className="about-muted">
                      {p.labels.authors}{' '}
                      {p.publication.authors.map((author, i) => (
                        <Fragment key={author}>
                          {i > 0 && ', '}
                          {author === p.profile.name ? <strong>{author}</strong> : author}
                        </Fragment>
                      ))}
                    </p>
                    <p className="about-inline-links">
                      <ExternalLink href={p.publication.url}>{p.labels.readPublication}</ExternalLink>
                      <ExternalLink href={p.publication.doi}>{p.labels.doi}</ExternalLink>
                    </p>
                  </div>
                </article>
              )}
              <article className="about-row">
                <div className="about-row-meta">
                  <span>{p.thesis.label}</span>
                  <span className="about-muted">{p.thesis.status}</span>
                </div>
                <div className="about-row-body">
                  <p className="about-muted">{p.thesis.description}</p>
                </div>
              </article>
              <div className="about-row">
                <div className="about-row-meta">
                  <span>{p.writing.title}</span>
                </div>
                <div className="about-row-body">
                  <p className="about-muted">{p.writing.description}</p>
                  <ExternalLink href={p.contact.medium}>{p.writing.action}</ExternalLink>
                  {writing.map(entry => (
                    <article key={entry.url} className="writing-entry">
                      <ExternalLink href={entry.url!}>{entry.title}</ExternalLink>
                      {entry.date && <span className="about-muted">{entry.date}</span>}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="about-groups about-end">
            <div className="about-group credits">
              <h2 className="about-heading">{p.labels.credits}</h2>
              <ul>
                {p.credits.map(credit => (
                  <li key={credit.name}>
                    {credit.label} <ExternalLink href={credit.url}>{credit.name}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
            <section id={CONTACT} className="about-group" aria-labelledby="contact-title">
              <h2 id="contact-title" className="about-heading">
                {p.sections.contact.label}
              </h2>
              <ul>
                <li>
                  <ExternalLink href={`mailto:${p.contact.email}`}>{p.labels.emailShort}</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={p.contact.linkedin}>{p.labels.linkedin}</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={p.contact.github}>{p.labels.github}</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={p.contact.medium}>{p.labels.medium}</ExternalLink>
                </li>
                {cv && (
                  <li>
                    <ExternalLink href={cv} download>
                      {p.labels.cv}
                    </ExternalLink>
                  </li>
                )}
              </ul>
              {p.availability.visible && (
                <p className="about-muted about-availability">
                  {p.availability.label} · {p.availability.schedule}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
