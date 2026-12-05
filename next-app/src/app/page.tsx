import { portfolio as p } from '../data/portfolio';

export default function Home() {
  return <h1>{p.profile.name}</h1>;
}
