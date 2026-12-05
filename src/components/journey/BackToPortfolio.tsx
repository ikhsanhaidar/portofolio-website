import { portfolio as p } from '../../data/portfolio';

export default function BackToPortfolio() {
  return (
    <a className="journey-normal" href="/">
      {p.labels.backToPortfolio}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
