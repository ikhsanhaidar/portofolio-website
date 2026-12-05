import { organizationLogos } from '../data/portfolio';
import { publicAsset } from '../lib/assets';
import { cx } from '../lib/cx';

export default function OrganizationLogo({ name }: { name: string }) {
  const logo = organizationLogos[name];
  if (!logo || !publicAsset(logo.src)) return null;
  return (
    <span className={cx('organization-logo', logo.dark && 'logo-dark')}>
      <img src={logo.src} alt={logo.alt} width="112" height="56" loading="lazy" />
    </span>
  );
}
