import { portfolio as p } from '../data/portfolio';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="site-footer container">
      <div>
        <a className="footer-name" href="/">
          {p.profile.name}
        </a>
        <p>{p.footer.note}</p>
      </div>
      <div className="footer-links">
        <a href={p.contact.github}>
          <Icon name="github" size={16} />
          {p.labels.github}
        </a>
        <a href={p.contact.medium}>
          <Icon name="book" size={16} />
          {p.labels.medium}
        </a>
        <a href="#top">
          {p.labels.backTop}
          <Icon name="up" size={15} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {p.footer.copyright}
        </span>
        <span>{p.profile.location}</span>
      </div>
    </footer>
  );
}
