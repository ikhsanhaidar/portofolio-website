import { portfolio as p } from '../data/portfolio';
import { getWorkItems } from '../lib/projects';
import MaskText from '../components/motion/MaskText';
import WorkIndex from '../components/work/WorkIndex';

// Beranda: nama di dua kolom, intro di kolom kanan, lalu indeks karya (GRID / LIST).
export default function Home() {
  // Tanda generik © + dua digit tahun build, dekoratif (pembaca layar hanya membaca nama).
  const mark = `©${String(new Date().getFullYear()).slice(-2)}`;
  return (
    <>
      <section className="home-hero container" aria-labelledby="hero-title">
        <MaskText
          as="h1"
          id="hero-title"
          className="home-name"
          lines={p.profile.heroName}
          label={p.profile.name}
          waitForIntro
          suffix={
            <span className="home-mark" aria-hidden="true">
              {mark}
            </span>
          }
        />
        <p className="home-intro">{p.profile.intro}</p>
      </section>
      <section id="work" className="work container">
        <WorkIndex items={getWorkItems(p.projects)} />
      </section>
    </>
  );
}
