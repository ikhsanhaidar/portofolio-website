import { portfolio as p } from '../../data/portfolio';
import PixelCharacter from './PixelCharacter';
import NormalPortfolioToggle from './NormalPortfolioToggle';

/** Dialog tertutup di HTML; hanya dibuka oleh journey.ts setelah JavaScript siap. */
export default function InteractiveIntro() {
  return (
    <dialog
      className="journey-intro"
      data-journey-intro=""
      aria-labelledby="intro-title"
      aria-describedby="intro-description"
    >
      <div className="intro-top">
        <span className="journey-status">MIH / INTERACTIVE PORTFOLIO</span>
        <NormalPortfolioToggle skip />
      </div>
      <div className="intro-body">
        <div className="intro-avatar">
          <div className="intro-orbit" aria-hidden="true"></div>
          <PixelCharacter large />
          <span className="journey-status">Ikhsan / AI engineer in the making</span>
        </div>
        <p className="eyebrow">A different way to meet me</p>
        <h2 id="intro-title">{p.journey.intro}</h2>
        <p id="intro-description">{p.journey.prompt}</p>
        <div className="intro-actions">
          <button type="button" className="button journey-primary" data-start-journey="" data-intro-autofocus="">
            Explore interactively <span aria-hidden="true">→</span>
          </button>
          <form method="dialog">
            <button className="button journey-secondary" value="normal" data-direct-portfolio="">
              View portfolio directly
            </button>
          </form>
        </div>
        <p className="intro-note">Six stops. Real projects. My story, at your pace.</p>
      </div>
      <div className="intro-bottom">
        <span>MODELS → APPLICATIONS → IMPACT</span>
        <span>Keyboard · Mouse · Touch</span>
      </div>
    </dialog>
  );
}
