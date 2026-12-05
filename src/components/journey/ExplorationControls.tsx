export default function ExplorationControls() {
  return (
    <div className="exploration-controls">
      <div className="direction-controls" role="group" aria-label="Move between checkpoints">
        <button type="button" data-walk="-1" aria-label="Walk left">
          ←
        </button>
        <button type="button" data-walk="1" aria-label="Walk right">
          →
        </button>
      </div>
      <p>
        <kbd>←</kbd> <kbd>→</kbd> to walk <span>·</span> <kbd>Enter</kbd> to explore
        <br />
        <span>Or tap a checkpoint. Swipe to move.</span>
      </p>
      <span className="journey-status" data-visited-status="">
        0 / 6 EXPLORED
      </span>
      <span className="journey-motion-control" data-journey-motion-slot=""></span>
    </div>
  );
}
