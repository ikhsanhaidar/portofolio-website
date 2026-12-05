import { portfolio as p } from '../../data/portfolio';
import { buildMetadata } from '../../lib/metadata';
import AdventurePortfolio from '../../components/journey/AdventurePortfolio';

export const metadata = buildMetadata({
  title: `${p.journey.title} — ${p.profile.name}`,
  description: p.journey.intro,
  path: '/journey/',
});

export default function JourneyPage() {
  return <AdventurePortfolio />;
}
