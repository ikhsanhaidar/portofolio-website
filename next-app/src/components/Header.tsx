import { portfolio as p } from '../data/portfolio';
import Icon from './Icon';

const icons = ['briefcase', 'user', 'route', 'mail'];

/** Markup header. Tanpa JavaScript navigasi tetap terbuka (aria-expanded="true"); perilaku menu ditambahkan di Task 6. */
export default function Header() {
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label={`${p.profile.name} — ${p.labels.home}`}><span className="brand-mark" aria-hidden="true">{p.profile.initials}<span>.</span></span><span className="brand-name">{p.profile.brand}</span></a>
        <button className="menu-toggle" aria-controls="main-nav" aria-expanded="true" data-menu-toggle="" data-open-label={p.labels.menu} data-close-label={p.labels.closeMenu}><span data-menu-label="">{p.labels.menu}</span><span className="menu-lines" aria-hidden="true"></span></button>
        <nav id="main-nav" aria-label={p.labels.navigation}>
          {p.nav.map((item, i) => <a key={item.href} href={item.href} className={i === p.nav.length - 1 ? 'nav-contact' : undefined}><Icon name={icons[i]} size={15} /><span>{item.label}</span></a>)}
        </nav>
      </div>
    </header>
  );
}
