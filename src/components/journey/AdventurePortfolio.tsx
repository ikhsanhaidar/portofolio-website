import { portfolio as p } from '../../data/portfolio';
import PixelCharacter from './PixelCharacter';
import JourneyCheckpoint from './JourneyCheckpoint';
import ExplorationControls from './ExplorationControls';
import BackToPortfolio from './BackToPortfolio';
import JourneyPanelContent from './JourneyPanelContent';
import JourneyController from './JourneyController';

/** Halaman /journey: markup dirender di server dan tersembunyi; JourneyController menampilkannya setelah JavaScript siap. */
export default function AdventurePortfolio() {
  return (
    <>
      <p className="journey-fallback container" data-journey-fallback="">
        {p.labels.journeyNoScript} <a href="/">{p.labels.backToPortfolio}</a>
      </p>
      <section
        className="adventure container"
        id="exploration"
        data-adventure=""
        hidden
        aria-labelledby="adventure-title"
      >
        <div className="adventure-heading">
          <div>
            <p className="eyebrow">An interactive introduction</p>
            <h1 id="adventure-title">
              {p.journey.title}
              <span>.</span>
            </h1>
          </div>
          <BackToPortfolio />
        </div>
        <div className="journey-console">
          <div className="console-topline">
            <span className="journey-status">
              <span className="journey-indicator" aria-hidden="true"></span> EXPLORATION MODE
            </span>
            <span className="journey-status">SIX STOPS / ONE STORY</span>
          </div>
          <div
            className="journey-map"
            data-journey-map=""
            tabIndex={0}
            role="group"
            aria-label="Journey map. Use left and right arrow keys to walk, and Enter to open a checkpoint."
            aria-describedby="journey-location"
          >
            <div className="journey-sky" aria-hidden="true">
              <span>BUILD. LEARN. ITERATE.</span>
              <div className="sky-grid"></div>
            </div>
            <div className="journey-world" data-journey-world="">
              <div className="world-track" aria-hidden="true"></div>
              {p.journey.checkpoints.map((checkpoint, index) => (
                <JourneyCheckpoint key={checkpoint.id} checkpoint={checkpoint} index={index} />
              ))}
              <div className="journey-player" data-journey-player="">
                <span className="player-label">IKHSAN</span>
                <PixelCharacter />
                <span className="player-shadow"></span>
              </div>
            </div>
          </div>
          <div className="checkpoint-arrival" id="journey-location">
            <div>
              <p className="journey-status" data-location-landmark="">
                {p.journey.checkpoints[0].landmark}
              </p>
              <h3 data-location-title="">Home</h3>
              <p data-location-description="">{p.journey.checkpoints[0].description}</p>
            </div>
            <button type="button" className="button journey-primary" data-enter-checkpoint="">
              Enter Home <span aria-hidden="true">↗</span>
            </button>
          </div>
          <ExplorationControls />
        </div>
        <nav className="journey-quick-nav" aria-label="Journey checkpoints">
          {p.journey.checkpoints.map((checkpoint, index) => (
            <button key={checkpoint.id} type="button" data-quick-checkpoint={index}>
              <span className="journey-status">0{index + 1}</span>
              {checkpoint.title}
              <span className="checkpoint-complete" aria-label="Explored" hidden>
                ✓
              </span>
            </button>
          ))}
        </nav>
        <p className="journey-footer-note">Your portfolio, your pace. Every stop is also on the main portfolio page.</p>
        <p className="sr-only" role="status" aria-live="polite" data-journey-announcement=""></p>
      </section>
      <dialog className="journey-panel" data-journey-panel="" aria-labelledby="journey-panel-title">
        <div className="journey-panel-heading">
          <div>
            <p className="eyebrow">AI engineer journey</p>
            <h2 id="journey-panel-title">Home</h2>
          </div>
          <button type="button" className="panel-close" data-close-panel="" aria-label="Close checkpoint panel">
            Close <kbd>Esc</kbd>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="journey-panel-scroll" data-panel-scroll="">
          {p.journey.checkpoints.map(checkpoint => (
            <div key={checkpoint.id} data-panel-content={checkpoint.id} hidden>
              <JourneyPanelContent id={checkpoint.id} />
            </div>
          ))}
        </div>
        <div className="journey-panel-bottom">
          <a className="text-link" href="/#home" data-panel-section="" data-normal-section="">
            View this section in portfolio ↗
          </a>
          <BackToPortfolio />
        </div>
      </dialog>
      <JourneyController />
    </>
  );
}
