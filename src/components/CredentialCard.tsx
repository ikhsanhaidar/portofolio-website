import { portfolio as p, type Credential } from '../data/portfolio';
import { publicAsset } from '../lib/assets';
import OrganizationLogo from './OrganizationLogo';
import Icon, { type IconName } from './Icon';
import Arrow from './Arrow';

const icons: IconName[] = ['brain', 'code', 'graduation', 'cloud', 'mic', 'network', 'cpu'];

export default function CredentialCard({ credential, index }: { credential: Credential; index: number }) {
  const evidence = credential.evidence.filter(item => publicAsset(item.src));
  const preview = evidence[0];
  return (
    <article className="credential-card">
      <div className="credential-card-header">
        <span className="credential-icon">
          {credential.logo ? (
            <OrganizationLogo name={credential.logo} />
          ) : (
            <Icon name={icons[index % icons.length]} size={23} />
          )}
        </span>
        <div>
          <h4>{credential.title}</h4>
          {credential.issuer && <p>{credential.issuer}</p>}
        </div>
      </div>
      <p className="credential-summary">{credential.summary}</p>
      {credential.date && (
        <p className="credential-date">
          <Icon name="calendar" size={13} />
          {credential.date}
        </p>
      )}
      {preview && (
        <a className="credential-preview" href={preview.src} aria-label={`${p.labels.viewDocument}: ${preview.title}`}>
          <div className="certificate-thumbnail">
            {publicAsset(preview.image.src) ? (
              <img
                src={preview.image.src}
                alt={preview.image.alt}
                width={preview.image.width}
                height={preview.image.height}
                loading="lazy"
              />
            ) : (
              <Icon name="badge" size={42} />
            )}
          </div>
          <span className="preview-caption">
            <Icon name="file" size={15} />
            <span>
              {preview.title}
              <small>
                {preview.format} · {p.labels.viewDocument}
              </small>
            </span>
            <Arrow diagonal />
          </span>
        </a>
      )}
      {evidence.length > 0 && (
        <details className="credential-evidence" data-credential-evidence="">
          <summary>
            <span>
              <Icon name="badge" size={16} />
              {p.labels.evidenceToggle}
              <span className="evidence-count">{evidence.length}</span>
            </span>
            <span className="details-plus" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="evidence-gallery">
            {evidence.map(item => (
              <a key={item.id} className="evidence-item" href={item.src} data-certificate-link="">
                <div className="evidence-thumbnail">
                  {publicAsset(item.image.src) ? (
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                    />
                  ) : (
                    <Icon name="badge" size={28} />
                  )}
                </div>
                <span className="evidence-title">
                  {item.title}
                  <Arrow diagonal />
                </span>
                <span className="evidence-meta">
                  {item.format}
                  {item.date && <> · {item.date}</>}
                </span>
                {item.note && <span className="evidence-note">{item.note}</span>}
              </a>
            ))}
          </div>
        </details>
      )}
      {credential.verificationUrl && (
        <a className="text-link" href={credential.verificationUrl}>
          {p.labels.verify}
          <Arrow diagonal />
        </a>
      )}
      {!evidence.length && credential.image && publicAsset(credential.image.src) && (
        <a className="text-link" href={credential.image.src}>
          {p.labels.certificate}
          <Arrow diagonal />
        </a>
      )}
    </article>
  );
}
