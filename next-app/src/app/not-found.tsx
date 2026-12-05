import { portfolio as p } from '../data/portfolio';
import Arrow from '../components/Arrow';

export default function NotFound() {
  return <section className="container not-found"><p className="eyebrow">404</p><h1>{p.labels.notFound}</h1><p>{p.labels.notFoundBody}</p><a className="button button-dark" href="/">{p.labels.notFoundAction}<Arrow /></a></section>;
}
